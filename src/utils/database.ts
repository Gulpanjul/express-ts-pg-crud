import pool from "../config/db";

const connect = async () => {
  try {
    await pool.query("SELECT NOW()");
    return "Database connected!";
  } catch (error) {
    console.error("Database connection error:", error);
    throw error;
  }
};

export default connect;
