import { Router } from "express";
import { pool } from "../lib/db";

const router = Router();

async function getAllSettings(): Promise<Record<string, string>> {
  const res = await pool.query("SELECT key, value FROM site_settings");
  const obj: Record<string, string> = {};
  for (const row of res.rows) {
    obj[row.key] = row.value;
  }
  return obj;
}

router.get("/settings", async (_req, res) => {
  try {
    const settings = await getAllSettings();
    const parsed = {
      ...settings,
      globalFeeAmount: Number(settings.globalFeeAmount) || 50,
    };
    res.json(parsed);
  } catch {
    res.status(500).json({ error: "فشل في جلب الإعدادات" });
  }
});

router.patch("/settings", async (req, res) => {
  try {
    const updates = req.body as Record<string, string | number>;
    for (const [key, value] of Object.entries(updates)) {
      await pool.query(
        "INSERT INTO site_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2",
        [key, String(value)]
      );
    }
    const settings = await getAllSettings();
    const parsed = {
      ...settings,
      globalFeeAmount: Number(settings.globalFeeAmount) || 50,
    };
    res.json(parsed);
  } catch {
    res.status(500).json({ error: "فشل في حفظ الإعدادات" });
  }
});

router.get("/rates", (_req, res) => {
  res.json({
    rates: {
      SAR: 3.75,
      AED: 3.67,
      KWD: 0.31,
      QAR: 3.64,
    },
  });
});

export default router;
