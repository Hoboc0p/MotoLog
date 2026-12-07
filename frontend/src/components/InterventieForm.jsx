import { useState } from "react";
import { MOTOCICLETE, CATEGORII } from "../constants.js";
import styles from "./InterventieForm.module.css";

const MOTO_OPTIONS = MOTOCICLETE.filter((m) => m.id !== "toate");
const TITLU_MAX = 80;
const GOL = {
  title: "",
  motoId: "yamaha",
  type: "Consumabile",
  cost: "",
  categorie_id: null,
  is_done: false,
};

export default function InterventieForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă Lucrare",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.title);
  const [motoId, setMotoId] = useState(initial.motoId);
  const [type, setType] = useState(initial.type);
  const [cost, setCost] = useState(initial.cost ?? "");
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [isDone, setIsDone] = useState(Boolean(initial.is_done));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Titlul lucrării este obligatoriu.";
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    const costNum = Number(cost);
    if (cost === "" || cost === null || !Number.isFinite(costNum) || costNum < 0) {
      return "Te rog introdu un cost valid (pozitiv).";
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        motoId,
        title: titlu.trim(),
        type,
        cost: Number(cost),
        categorie_id: categorieId,
        is_done: isDone,
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.title);
        setCost(GOL.cost);
        setMotoId(GOL.motoId);
        setType(GOL.type);
        setCategorieId(GOL.categorie_id);
        setIsDone(GOL.is_done);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Titlu lucrare
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Schimb ulei..."
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Motocicletă
        <select
          value={motoId}
          onChange={(e) => setMotoId(e.target.value)}
          data-testid="form-motoId"
        >
          {MOTO_OPTIONS.map((m) => (
            <option key={m.id} value={m.id}>{m.nume}</option>
          ))}
        </select>
      </label>

      <div className={styles.row}>
        <label>
          Tip intervenție
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            data-testid="form-type"
          >
            {CATEGORII.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </label>

        <label>
          Cost (lei)
          <input
            type="number"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            placeholder="Ex: 250"
            min="0"
            data-testid="form-cost"
          />
        </label>
      </div>

      <label>
        Categorie sistem
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={isDone}
            onChange={(e) => setIsDone(e.target.checked)}
            data-testid="form-is_done"
          />
          Finalizat
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" disabled={trimite} className={styles.submitBtn} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}