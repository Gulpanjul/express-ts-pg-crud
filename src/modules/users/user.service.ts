import pool from "../../config/db";
import bcrypt from "bcrypt";

export type TUser = {
  id: number;
  username: string;
  password: string;
};

export const createUser = async (username: string, password: string) => {
  const hashed = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username`,
    [username, hashed]
  );

  return result.rows[0];
};

export const findUserByUsername = async (username: string) => {
  const result = await pool.query(
    `SELECT id, username, password FROM users WHERE username = $1`,
    [username]
  );
  return result.rows[0] ?? null;
};

export const findUserById = async (id: number) => {
  const result = await pool.query(
    `SELECT id, username FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0] ?? null;
};

export const verifyPassword = async (plainPassword: string, hash: string) => {
  return await bcrypt.compare(plainPassword, hash);
};
