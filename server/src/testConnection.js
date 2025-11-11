import pool from "./db/connection.js";

try {
  const [rows] = await pool.query("SELECT NOW() AS time");
  console.log("✅ Connected to Aiven MySQL successfully:", rows);
} catch (err) {
  console.error("❌ Connection failed:", err.message);
}
