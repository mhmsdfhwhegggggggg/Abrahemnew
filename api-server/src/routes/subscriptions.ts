import { Router } from "express";
import { pool } from "../lib/db";

const router = Router();

// GET all subscriptions (admin view)
router.get("/subscriptions", async (_req, res) => {
  try {
    const result = await pool.query("SELECT * FROM subscriptions ORDER BY created_at DESC");
    res.json(result.rows);
  } catch {
    res.status(500).json({ error: "Failed to fetch subscriptions" });
  }
});

// POST new subscription
router.post("/subscriptions", async (req, res) => {
  try {
    const { name, country, phone, iban, package: pkg } = req.body;
    const result = await pool.query(
      `INSERT INTO subscriptions (name, country, phone, iban, package_id)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, country, phone, iban || "", pkg || ""]
    );
    res.status(201).json(result.rows[0]);
  } catch {
    res.status(500).json({ error: "Failed to create subscription request" });
  }
});

export default router;
