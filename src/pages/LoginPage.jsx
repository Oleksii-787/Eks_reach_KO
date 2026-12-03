import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const [name, setName] = useState("");
  const { user, login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/watchlist";

  function handleSubmit(e) {
    e.preventDefault();
    login(name);
    navigate(redirectTo, { replace: true });
  }

  return (
    <section className="login-section">
      <h1 className="page-title">Вхід</h1>

      {user ? (
        <div className="login-card">
          <p>
            Ви вже увійшли як <strong>{user.name}</strong>.
          </p>
        </div>
      ) : (
        <form className="login-card" onSubmit={handleSubmit}>
          <label htmlFor="username-input" className="filter-label">
            Ваше ім&apos;я
          </label>
          <input
            id="username-input"
            type="text"
            className="filter-control"
            placeholder="Наприклад: Олексій"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button type="submit" className="btn-watch login-submit">
            Увійти
          </button>
        </form>
      )}
    </section>
  );
}