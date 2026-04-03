import app from "./app";
import { logger } from "./lib/logger";
import { pool } from "./lib/db";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

async function start() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS packages (
        id SERIAL PRIMARY KEY,
        country VARCHAR(255) NOT NULL,
        flag VARCHAR(50) NOT NULL,
        currency VARCHAR(50) NOT NULL,
        subtitle TEXT,
        capital VARCHAR(255) NOT NULL,
        daily_profit VARCHAR(255) NOT NULL,
        total_return VARCHAR(255) NOT NULL,
        duration VARCHAR(255) NOT NULL,
        popular BOOLEAN DEFAULT false
      );

      CREATE TABLE IF NOT EXISTS subscriptions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        country VARCHAR(255) NOT NULL,
        phone VARCHAR(255) NOT NULL,
        iban VARCHAR(255),
        package_id VARCHAR(255),
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info("Database customized tables initialized successfully.");
  } catch (err) {
    logger.error({ err }, "Error initializing DB tables");
  }

  app.listen(port, (err) => {
    if (err) {
      logger.error({ err }, "Error listening on port");
      process.exit(1);
    }
    logger.info({ port }, "Server listening");
  });
}

start();
