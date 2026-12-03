import { useEffect, useState } from "react";
import { FILMS_URL } from "../api/endpoints";
import FilmCard from "../components/FilmCard";

export default function FilmsPage() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDirector, setSelectedDirector] = useState("all");
  const [sortBy, setSortBy] = useState("oldest");

  useEffect(() => {
    async function loadFilms() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(FILMS_URL);
        if (!response.ok) {
          throw new Error("Не вдалося завантажити фільми");
        }
        const data = await response.json();
        setFilms(data);
      } catch (err) {
        setError(err.message || "Помилка завантаження");
      } finally {
        setLoading(false);
      }
    }

    loadFilms();
  }, []);

  const directors = Array.from(
    new Set(films.map((film) => film.director).filter(Boolean))
  );

  const filteredFilms = films
    .filter((film) => {
      const matchesTitle = film.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesDirector =
        selectedDirector === "all" || film.director === selectedDirector;
      return matchesTitle && matchesDirector;
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return Number(b.release_date) - Number(a.release_date);
      }
      if (sortBy === "rating") {
        return Number(b.rt_score) - Number(a.rt_score);
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return Number(a.release_date) - Number(b.release_date);
    });

  function handleReset() {
    setSearchQuery("");
    setSelectedDirector("all");
    setSortBy("oldest");
  }

  if (loading) {
    return (
      <section>
        <h1 className="page-title">Фільми студії Ghibli</h1>
        <p className="status-text">Завантаження фільмів...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h1 className="page-title">Фільми студії Ghibli</h1>
        <p className="error-text">{error}</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="page-title">Фільми студії Ghibli</h1>

      <div className="filters-panel">
        <div className="filter-group">
          <label htmlFor="search-input" className="filter-label">
            Пошук за назвою
          </label>
          <input
            id="search-input"
            type="text"
            className="filter-control"
            placeholder="Наприклад: Totoro"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="director-select" className="filter-label">
            Режисер
          </label>
          <select
            id="director-select"
            className="filter-control"
            value={selectedDirector}
            onChange={(e) => setSelectedDirector(e.target.value)}
          >
            <option value="all">Усі режисери</option>
            {directors.map((director) => (
              <option key={director} value={director}>
                {director}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select" className="filter-label">
            Сортування
          </label>
          <select
            id="sort-select"
            className="filter-control"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="oldest">Спочатку старі</option>
            <option value="newest">Спочатку нові</option>
            <option value="rating">За рейтингом</option>
            <option value="title">За назвою (А-Я)</option>
          </select>
        </div>

        <button type="button" className="btn-reset" onClick={handleReset}>
          Скинути
        </button>
      </div>

      <p className="found-count">
        Знайдено: {filteredFilms.length} з {films.length}
      </p>

      {filteredFilms.length === 0 ? (
        <p className="status-text">
          За заданими критеріями фільмів не знайдено.
        </p>
      ) : (
        <div className="films-grid">
          {filteredFilms.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  );
}
