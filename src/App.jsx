import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router";
import { AppProvider, useApp } from "./context/AppContext";
import Layout from "./components/Layout";
import FilmsPage from "./pages/FilmsPage";
import FilmDetailsPage from "./pages/FilmDetailsPage";
import WatchlistPage from "./pages/WatchlistPage";
import LoginPage from "./pages/LoginPage";

function ProtectedRoute({ children }) {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<FilmsPage />} />
            <Route path="films/:id" element={<FilmDetailsPage />} />
            <Route
              path="watchlist"
              element={
                <ProtectedRoute>
                  <WatchlistPage />
                </ProtectedRoute>
              }
            />
            <Route path="login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}