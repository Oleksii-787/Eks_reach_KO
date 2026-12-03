import { Link } from "react-router";
import { useApp } from "../context/AppContext";

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useApp();

  return (
    <section>
      <h1 className="page-title">Хочу подивитись ({watchlist.length})</h1>

      {watchlist.length === 0 ? (
        <div className="empty-box">
          <p className="status-text">Список поки порожній.</p>
          <Link to="/" className="back-link" style={{ marginTop: "12px", marginBottom: 0 }}>
            ← Перейти до каталогу фільмів
          </Link>
        </div>
      ) : (
        <div className="watchlist-list">
          {watchlist.map((film) => (
            <div key={film.id} className="watchlist-item">
              <Link to={`/films/${film.id}`} className="watchlist-poster-link">
                <img
                  src={film.image}
                  alt={film.title}
                  className="watchlist-poster"
                />
              </Link>

              <div className="watchlist-info">
                <Link to={`/films/${film.id}`} className="film-title">
                  {film.title}
                </Link>
                <p className="film-meta">
                  {film.release_date} · {film.director} · 🍅 {film.rt_score}%
                </p>
              </div>

              <button
                type="button"
                className="btn-remove"
                onClick={() => removeFromWatchlist(film.id)}
              >
                Прибрати
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}