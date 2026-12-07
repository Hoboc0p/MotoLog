import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import InterventieForm from "../components/InterventieForm.jsx";
import {
  deleteInterventie,
  fetchCategorii,
  fetchInterventie,
  updateInterventie,
} from "../api.js";
import { MOTOCICLETE, BADGE_CLASSES } from "../constants.js";
import styles from "./InterventieDetaliuPage.module.css";

export default function InterventieDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchInterventie(id), fetchCategorii()])
      .then(([dateTask, dateCategorii]) => {
        if (!ignore) {
          setTask(dateTask);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updateInterventie(task.id, modificari);
    setTask(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi "${task.title}"?`)) return;
    try {
      await deleteInterventie(task.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile...
      </p>
    );
  }

  if (error && !task) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Intervenția nu a putut fi încărcată: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  const moto = MOTOCICLETE.find((m) => m.id === task.motoId);
  const badgeClass = BADGE_CLASSES[task.type] || "";

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>Înapoi la listă</Link>

      {editare ? (
        <>
          <h2>Editează intervenția</h2>
          <InterventieForm
            categorii={categorii}
            initial={task}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2 className={task.is_done ? styles.done : undefined} data-testid="detail-title">
            {task.title}
          </h2>
          <dl className={styles.fields}>
            <dt>Motocicletă</dt>
            <dd>{moto?.nume ?? task.motoId}</dd>
            <dt>Tip</dt>
            <dd><span className={`badge ${badgeClass}`}>{task.type}</span></dd>
            <dt>Categorie</dt>
            <dd>{task.categorie_nume ?? "Fără categorie"}</dd>
            <dt>Cost</dt>
            <dd>{task.cost} lei</dd>
            <dt>Status</dt>
            <dd>{task.is_done ? "Finalizat" : "În lucru"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(task.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.btnEdit}
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}