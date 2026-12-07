import { pool } from "../config/mysql.config.js";

export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  return rows[0] || null;
};

export const createUser = async (username, email, password) => {
  const [result] = await pool.execute(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, password]
  );
  return result.insertId;
};

export const findUserById = async (id) => {
  const [rows] = await pool.execute(
    "SELECT id, username, email, created_at, updated_at FROM users WHERE id = ? LIMIT 1", [id]
  );
  return rows[0] || null;
};
