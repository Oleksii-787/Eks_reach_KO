import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { useApp } from "../context/AppContext";

export default function Layout() {
  const { user, logout, watchlist } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            🎬 Кінотека Ghibli
          </Link>

          <nav className="nav">
            <NavLink to="/" end className="nav-link">
              Фільми
            </NavLink>
            <NavLink to="/watchlist" className="nav-link">
              Хочу подивитись <span className="badge">{watchlist.length}</span>
            </NavLink>

            {user ? (
              <div className="user-box">
                <span className="user-name">{user.name}</span>
                <button type="button" className="btn-logout" onClick={handleLogout}>
                  Вийти
                </button>
              </div>
            ) : (
              <NavLink to="/login" className="nav-link">
                Увійти
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}