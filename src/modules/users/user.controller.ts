import { Request, Response } from "express";
import * as service from "./user.service";
import jwt, { Secret } from "jsonwebtoken";
import dotenv from "dotenv";
import { generateToken } from "../../middlewares/auth";
dotenv.config();

const JWT_SECRET: Secret = process.env.JWT_SECRET as string;

export const register = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res
        .status(400)
        .json({ message: "Username and password are required" });

    const existing = await service.findUserByUsername(username);
    if (existing)
      return res.status(409).json({ message: "Username already exists" });

    const user = await service.createUser(username, password);
    return res.status(201).json({ user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res
        .status(400)
        .json({ message: "Username and password are required" });

    const user = await service.findUserByUsername(username);
    if (!user) return res.status(404).json({ message: "Invalid credentials" });

    const isPasswordValid = await service.verifyPassword(
      password,
      user.password
    );
    if (!isPasswordValid)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    return res.json({ token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
