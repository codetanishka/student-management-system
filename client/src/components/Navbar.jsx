import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="app-navbar">
      <div className="flex items-center gap-3">
        <div className="app-navbar__mark">Student Management</div>
        <div>
          <p className="app-navbar__eyebrow">Dashboard</p>
          <span className="app-navbar__title">Student management</span>
        </div>
      </div>
      <Link to="/students/new" className="app-button app-button--primary">
        + Add student
      </Link>
    </nav>
  );
}
