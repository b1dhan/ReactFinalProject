import { Link, useLocation } from "react-router-dom";

function Navbar({ pendingCount, darkMode, setDarkMode }) {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          <iconify-icon icon="feather:check-square" width="28" height="28"></iconify-icon>
          <span>TaskFlow</span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link
          to="/"
          className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
        >
          <iconify-icon icon="feather:home" width="18" height="18"></iconify-icon>
          Home
        </Link>

        <Link
          to="/pending"
          className={`nav-link pending-link ${location.pathname === "/pending" ? "active" : ""}`}
        >
          <div className="bell-container">
            <iconify-icon icon="feather:bell" width="18" height="18"></iconify-icon>
            {pendingCount > 0 && (
              <span className="pending-badge">{pendingCount}</span>
            )}
          </div>
          Pending
        </Link>

        <Link
          to="/completed"
          className={`nav-link ${location.pathname === "/completed" ? "active" : ""}`}
        >
          <iconify-icon icon="feather:check-circle" width="18" height="18"></iconify-icon>
          Done
        </Link>
      </div>

      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle theme"
      >
        {darkMode ? (
          <iconify-icon icon="feather:sun" width="20" height="20"></iconify-icon>
        ) : (
          <iconify-icon icon="feather:moon" width="20" height="20"></iconify-icon>
        )}
      </button>
    </nav>
  );
}

export default Navbar;
