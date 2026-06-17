import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Job Hunt Tracker
        </Link>

        <div className="navbar-links">
          <Link to="/add-job" className="navbar-link">
            Add Job
          </Link>

          <Link to="/analytics" className="navbar-link">
            Analytics
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;