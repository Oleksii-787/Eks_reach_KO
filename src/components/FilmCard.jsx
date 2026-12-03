import { Link } from "react-router";

export default function FilmCard({ film }) {
  return (
    <article className="film-card">
      <Link to={`/films/${film.id}`} className="film-poster-link">
        <img
          src={film.image}
          alt={film.title}
          className="film-poster"
          loading="lazy"
        />
        <span className="film-score">🍅 {film.rt_score}%</span>
      </Link>

      <div className="film-body">
        <Link to={`/films/${film.id}`} className="film-title">
          {film.title}
        </Link>
        <p className="film-meta">
          {film.release_date} · {film.director}
        </p>

        <button type="button" className="btn-watch">
          🎬 Хочу подивитись
        </button>
      </div>
    </article>
  );
}