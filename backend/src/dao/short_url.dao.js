import { pool } from "../config/mysql.config.js";

export const saveShortUrl = async (shortUrl, longUrl, userId) => {
  const [result] = await pool.execute(
    "INSERT INTO short_urls (full_url, short_url, user_id) VALUES (?, ?, ?)",
    [longUrl, shortUrl, userId || null]
  );
  return result.insertId;
};

export const getShortUrl = async (shortUrl) => {
  const [rows] = await pool.execute(
    "SELECT id, full_url, short_url, clicks, user_id FROM short_urls WHERE short_url = ? LIMIT 1",
    [shortUrl]
  );
  if (!rows[0]) return null;
  await pool.execute("UPDATE short_urls SET clicks = clicks + 1 WHERE short_url = ?", [shortUrl]);
  return { ...rows[0], clicks: rows[0].clicks + 1 };
};

export const getUrlsByUser = async (userId, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const [urls] = await pool.execute(
    `SELECT id AS _id, full_url, short_url, clicks, user_id, created_at
     FROM short_urls WHERE user_id = ? ORDER BY id DESC LIMIT ? OFFSET ?`,
    [userId, Number(limit), Number(offset)]
  );
  const [countRows] = await pool.execute(
    "SELECT COUNT(*) AS totalUrls FROM short_urls WHERE user_id = ?", [userId]
  );
  return { urls, totalUrls: countRows[0].totalUrls };
};

export const incrementClick = async (shortUrl) => {
  await pool.execute("UPDATE short_urls SET clicks = clicks + 1 WHERE short_url = ?", [shortUrl]);
};
