import { pool } from "../config/mysql.config.js";

export const saveAnalytics = async (shortUrl, browser, device, referrer) => {
  await pool.execute(
    "INSERT INTO analytics (short_url, browser, device, referrer) VALUES (?, ?, ?, ?)",
    [shortUrl, browser, device, referrer]
  );
};
