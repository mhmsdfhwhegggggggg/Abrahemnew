import { Router } from "express";
import { pool } from "../lib/db";

const router = Router();

function rowToPackage(row: Record<string, unknown>) {
  return {
    id: row.id,
    country: row.country,
    flag: row.flag,
    currency: row.currency,
    subtitle: row.subtitle,
    capital: row.capital,
    dailyProfit: row.daily_profit,
    totalReturn: row.total_return,
    duration: row.duration,
    popular: row.popular
  };
}

// GET all packages
router.get("/packages", async (_req, res) => {
  try {
    const result = await pool.query("SELECT * FROM packages ORDER BY id");
    res.json(result.rows.map(rowToPackage));
  } catch {
    res.status(500).json({ error: "Failed to fetch packages" });
  }
});

// POST new package
router.post("/packages", async (req, res) => {
  try {
    const d = req.body;
    const result = await pool.query(
      `INSERT INTO packages (country, flag, currency, subtitle, capital, daily_profit, total_return, duration, popular)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [d.country, d.flag, d.currency, d.subtitle || '', d.capital, d.dailyProfit, d.totalReturn, d.duration, d.popular || false]
    );
    res.status(201).json(rowToPackage(result.rows[0]));
  } catch {
    res.status(500).json({ error: "Failed to create package" });
  }
});

// PATCH update package
router.patch("/packages/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const d = req.body;
    const result = await pool.query(
      `UPDATE packages SET 
        country = COALESCE($1, country),
        flag = COALESCE($2, flag),
        currency = COALESCE($3, currency),
        subtitle = COALESCE($4, subtitle),
        capital = COALESCE($5, capital),
        daily_profit = COALESCE($6, daily_profit),
        total_return = COALESCE($7, total_return),
        duration = COALESCE($8, duration),
        popular = COALESCE($9, popular)
       WHERE id = $10 RETURNING *`,
      [d.country ?? null, d.flag ?? null, d.currency ?? null, d.subtitle ?? null, d.capital ?? null, d.dailyProfit ?? null, d.totalReturn ?? null, d.duration ?? null, d.popular ?? null, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rowToPackage(result.rows[0]));
  } catch {
    res.status(500).json({ error: "Failed to update package" });
  }
});

// DELETE package
router.delete("/packages/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await pool.query("DELETE FROM packages WHERE id = $1 RETURNING id", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Failed to delete package" });
  }
});

export default router;
