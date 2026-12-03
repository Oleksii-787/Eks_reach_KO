import { Link, useParams } from "react-router";

export default function FilmDetailsPage() {
  const { id } = useParams();

  return (
    <section>
      <Link to="/" className="back-link">
        ← До всіх фільмів
      </Link>
      <h1 className="page-title">Сторінка фільму</h1>
      <p>ID фільму: {id}</p>
    </section>
  );
}