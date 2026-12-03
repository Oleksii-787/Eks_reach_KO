import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getFilmByIdUrl } from "../api/endpoints";
import { useApp } from "../context/AppContext";

function formatDuration(minutes) {
  const total = Number(minutes);
  if (!total) return "";
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  return hours > 0 ? `${hours} год ${mins} хв` : `${mins} хв`;
}

export default function FilmDetailsPage() {
  const { id } = useParams();
  const { isInWatchlist, toggleWatchlist } = useApp();

  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFilm() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(getFilmByIdUrl(id));
        if (!response.ok) {
          throw new Error("Фільм не знайдено");
        }
        const data = await response.json();
        setFilm(data);
      } catch (err) {
        setError(err.message || "Помилка завантаження фільму");
      } finally {
        setLoading(false);
      }
    }

    loadFilm();
  }, [id]);

  if (loading) {
    return (
      <section>
        <Link to="/" className="back-link">
          ← До всіх фільмів
        </Link>
        <p className="status-text">Завантаження інформації про фільм...</p>
      </section>
    );
  }

  if (error || !film) {
    return (
      <section>
        <Link to="/" className="back-link">
          ← До всіх фільмів
        </Link>
        <p className="error-text">{error || "Фільм не знайдено"}</p>
      </section>
    );
  }

  const saved = isInWatchlist(film.id);

  return (
    <section>
      <Link to="/" className="back-link">
        ← До всіх фільмів
      </Link>

      <div className="details-card">
        <div className="details-poster-wrap">
          <img
            src={film.image}
            alt={film.title}
            className="details-poster"
          />
        </div>

        <div className="details-info">
          <h1 className="details-title">{film.title}</h1>
          {film.original_title && (
            <p className="details-subtitle">
              {film.original_title}
              {film.original_title_romanised
                ? ` (${film.original_title_romanised})`
                : ""}
            </p>
          )}

          <dl className="details-meta">
            <div className="meta-row">
              <dt>Режисер</dt>
              <dd>{film.director}</dd>
            </div>
            <div className="meta-row">
              <dt>Продюсер</dt>
              <dd>{film.producer}</dd>
            </div>
            <div className="meta-row">
              <dt>Рік виходу</dt>
              <dd>{film.release_date}</dd>
            </div>
            <div className="meta-row">
              <dt>Тривалість</dt>
              <dd>{formatDuration(film.running_time)}</dd>
            </div>
            <div className="meta-row">
              <dt>Рейтинг</dt>
              <dd>🍅 {film.rt_score}%</dd>
            </div>
          </dl>

          <p className="details-description">{film.description}</p>

          <button
            type="button"
            className={`btn-watch details-btn ${saved ? "btn-watch--saved" : ""}`}
            onClick={() => toggleWatchlist(film)}
          >
            {saved ? "✓ У списку" : "+ Хочу подивитись"}
          </button>
        </div>
      </div>
    </section>
  );
}