import express from "express";
import userRouter from "../modules/users/user.routes";

const app = express();

app.use("/users", userRouter);

export default app;


