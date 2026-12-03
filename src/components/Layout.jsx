import { Link, NavLink, Outlet } from "react-router";

export default function Layout() {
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
              Хочу подивитись <span className="badge">0</span>
            </NavLink>
            <NavLink to="/login" className="nav-link">
              Увійти
            </NavLink>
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