import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{ borderBottom: "0.5px solid #e5e3dc" }}
      className="bg-white px-8 h-14 flex items-center justify-between"
    >
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
        <span className="text-sm font-medium text-gray-800">
          Student management
        </span>
      </div>
      <Link
        to="/students/new"
        className="bg-indigo-600 text-white text-xs font-medium px-4 py-2 rounded-lg flex items-center gap-1 hover:bg-indigo-700"
      >
        + Add student
      </Link>
    </nav>
  );
}
