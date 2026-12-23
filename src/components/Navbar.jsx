import { NavLink, Link } from "react-router";

function Navbar({ user, handleLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        plantify<span>.</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/plants">
          Explore Plants
        </NavLink>

        {user ? (
          <>
            <NavLink to="/identify">
              Identify Plant
            </NavLink>

            <NavLink to="/my-garden">
              My Garden
            </NavLink>

            <button onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/sign-in">
              Sign In
            </NavLink>

            <NavLink to="/sign-up" className="nav-signup">
              Sign Up
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;