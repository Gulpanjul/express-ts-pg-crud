import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import appRouter from "./routes/api";

import db from "./utils/database";

dotenv.config();

async function init() {
  try {
    const port = process.env.PORT || 3000;
    const result = await db();

    console.log("database status:", result);

    const app = express();

    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }))

    app.get("/", (req, res) => {
      res.status(200).json({
        message: "Server is running",
        data: null,
      });
    });

    app.use("/api", appRouter);

    app.listen(port, () =>
      console.log(`Server running on port http://localhost:${port}`)
    );
  } catch (error) {
    console.log(error);
  }
}

init();
