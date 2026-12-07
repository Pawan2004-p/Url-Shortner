import mysql from "mysql2/promise";
import "dotenv/config";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "url_shortener",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const connectDB = async () => {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL Connected");
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS short_urls (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        full_url TEXT NOT NULL,
        short_url VARCHAR(20) NOT NULL UNIQUE,
        clicks BIGINT NOT NULL DEFAULT 0,
        user_id INT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_short_urls_user_id (user_id),
        CONSTRAINT fk_short_urls_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      ) ENGINE=InnoDB
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS analytics (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        short_url VARCHAR(20) NOT NULL,
        browser VARCHAR(255),
        device VARCHAR(255),
        referrer TEXT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_analytics_short_url (short_url)
      ) ENGINE=InnoDB
    `);
    connection.release();
  } catch (error) {
    console.error("MySQL connection/setup error:", error.message);
    process.exit(1);
  }
};

export { pool };
export default connectDB;
