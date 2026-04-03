import { Router } from "express";
import { pool } from "../lib/db";

const router = Router();

function rowToInvestor(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    username: row.username,
    password: row.password,
    capital: Number(row.capital),
    currency: row.currency,
    dailyProfit: Number(row.daily_profit),
    profitFee: Number(row.profit_fee),
    totalProfit: Number(row.total_profit),
    status: row.status,
    startDate: row.start_date instanceof Date
      ? row.start_date.toISOString().split("T")[0]
      : String(row.start_date),
    country: row.country,
    phone: row.phone,
    package: row.package,
    feePaid: row.fee_paid,
    withdrawalStatus: row.withdrawal_status,
    investorBankName: row.investor_bank_name,
    investorIBAN: row.investor_iban,
    investorCryptoWallet: row.investor_crypto_wallet,
  };
}

// GET all investors (admin)
router.get("/investors", async (_req, res) => {
  try {
    const result = await pool.query("SELECT * FROM investors ORDER BY id");
    res.json(result.rows.map(rowToInvestor));
  } catch {
    res.status(500).json({ error: "فشل في جلب المستثمرين" });
  }
});

// POST create investor (admin)
router.post("/investors", async (req, res) => {
  try {
    const d = req.body;
    const result = await pool.query(
      `INSERT INTO investors
        (name, username, password, capital, currency, daily_profit, profit_fee, total_profit,
         status, start_date, country, phone, package, fee_paid, withdrawal_status,
         investor_bank_name, investor_iban, investor_crypto_wallet)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
       RETURNING *`,
      [
        d.name, d.username, d.password, d.capital, d.currency,
        d.dailyProfit, d.profitFee, d.totalProfit,
        d.status, d.startDate, d.country, d.phone, d.package,
        d.feePaid, d.withdrawalStatus,
        d.investorBankName || "", d.investorIBAN || "", d.investorCryptoWallet || "",
      ]
    );
    res.status(201).json(rowToInvestor(result.rows[0]));
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    if (msg.includes("unique") || msg.includes("duplicate")) {
      res.status(409).json({ error: "اسم المستخدم مستخدم بالفعل" });
    } else {
      res.status(500).json({ error: "فشل في إضافة المستثمر" });
    }
  }
});

// PATCH update investor (admin)
router.patch("/investors/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const d = req.body;
    const result = await pool.query(
      `UPDATE investors SET
        name = COALESCE($1, name),
        username = COALESCE($2, username),
        password = COALESCE($3, password),
        capital = COALESCE($4, capital),
        currency = COALESCE($5, currency),
        daily_profit = COALESCE($6, daily_profit),
        profit_fee = COALESCE($7, profit_fee),
        total_profit = COALESCE($8, total_profit),
        status = COALESCE($9, status),
        start_date = COALESCE($10, start_date),
        country = COALESCE($11, country),
        phone = COALESCE($12, phone),
        package = COALESCE($13, package),
        fee_paid = COALESCE($14, fee_paid),
        withdrawal_status = COALESCE($15, withdrawal_status),
        investor_bank_name = COALESCE($16, investor_bank_name),
        investor_iban = COALESCE($17, investor_iban),
        investor_crypto_wallet = COALESCE($18, investor_crypto_wallet)
       WHERE id = $19
       RETURNING *`,
      [
        d.name ?? null, d.username ?? null, d.password ?? null,
        d.capital ?? null, d.currency ?? null,
        d.dailyProfit ?? null, d.profitFee ?? null, d.totalProfit ?? null,
        d.status ?? null, d.startDate ?? null, d.country ?? null,
        d.phone ?? null, d.package ?? null,
        d.feePaid ?? null, d.withdrawalStatus ?? null,
        d.investorBankName ?? null, d.investorIBAN ?? null, d.investorCryptoWallet ?? null,
        id,
      ]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "المستثمر غير موجود" });
      return;
    }
    res.json(rowToInvestor(result.rows[0]));
  } catch {
    res.status(500).json({ error: "فشل في تحديث المستثمر" });
  }
});

// DELETE investor (admin)
router.delete("/investors/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await pool.query("DELETE FROM investors WHERE id = $1 RETURNING id", [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: "المستثمر غير موجود" });
      return;
    }
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "فشل في حذف المستثمر" });
  }
});

// POST investor login
router.post("/investors/login", async (req, res) => {
  try {
    const { username, password } = req.body as { username: string; password: string };
    const result = await pool.query(
      "SELECT * FROM investors WHERE username = $1 AND password = $2",
      [username, password]
    );
    if (result.rows.length === 0) {
      res.status(401).json({ error: "اسم المستخدم أو كلمة المرور غير صحيحة" });
      return;
    }
    const investor = rowToInvestor(result.rows[0]);
    const { password: _pw, ...safeInvestor } = investor;
    res.json(safeInvestor);
  } catch {
    res.status(500).json({ error: "فشل في تسجيل الدخول" });
  }
});

export default router;
