import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaInterventie } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

const SELECT_INTERVENTIE = `
  SELECT i.id, i.motoId, i.title, i.type, i.cost, i.is_done, i.categorie_id,
         c.nume AS categorie_nume, i.created_at
  FROM interventii i
  LEFT JOIN categorii c ON c.id = i.categorie_id
`;

function mapInterventie(row) {
  return { ...row, is_done: Boolean(row.is_done) };
}

async function getInterventie(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_INTERVENTIE} WHERE i.id = ? AND i.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapInterventie(rows[0]) : null;
}

async function loadInterventie(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const item = await getInterventie(id, req.user.id);
  if (!item) {
    res.status(404).json({ error: "Intervenția nu există" });
    return null;
  }
  return item;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_INTERVENTIE} WHERE i.user_id = ? ORDER BY i.is_done ASC, i.created_at DESC, i.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapInterventie));
});

router.get("/:id", async (req, res) => {
  const item = await loadInterventie(req, res);
  if (item) res.json(item);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaInterventie(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const [result] = await pool.query(
    `INSERT INTO interventii (user_id, categorie_id, motoId, title, type, cost, is_done)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [req.user.id, date.categorie_id, date.motoId, date.title, date.type, date.cost, date.is_done]
  );
  res.status(201).json(await getInterventie(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
  const item = await loadInterventie(req, res);
  if (!item) return;

  const { erori, date } = valideazaInterventie(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }
  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE interventii SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), item.id, req.user.id]
  );
  res.json(await getInterventie(item.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
  const item = await loadInterventie(req, res);
  if (!item) return;

  await pool.query("DELETE FROM interventii WHERE id = ? AND user_id = ?", [
    item.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;