import { useEffect, useState } from "react";
import { FILMS_URL } from "../api/endpoints";
import FilmCard from "../components/FilmCard";

export default function FilmsPage() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      <p className="found-count">
        Знайдено: {films.length} з {films.length}
      </p>

      <div className="films-grid">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </section>
  );
}