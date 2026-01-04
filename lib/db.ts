import pkg from "pg";
const { Pool } = pkg;

// Create a PostgreSQL pool using environment variables
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,           // Prefer full URL if set
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "mydb",
});

// Simple wrapper for running SQL queries
export async function query(text: string, params?: any[]) {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } finally {
    client.release();
  }
}
