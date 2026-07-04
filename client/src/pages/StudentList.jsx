import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Avatar({ name }) {
  const initials = (name || "Student")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium flex items-center justify-center flex-shrink-0">
      {initials}
    </div>
  );
}

function ClassBadge({ name, section }) {
  const colors = {
    10: "bg-indigo-50 text-indigo-800",
    11: "bg-emerald-50 text-emerald-800",
    12: "bg-amber-50 text-amber-800",
  };
  const key = Object.keys(colors).find((k) => name?.includes(k)) || "10";
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[key]}`}
    >
      {name} · {section}
    </span>
  );
}

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    api.get("/students").then((res) => setStudents(res.data));
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const classLabel =
        `${student.class?.name || ""} ${student.class?.section || ""}`.toLowerCase();
      const haystack = [
        student.id,
        student.name,
        student.email,
        student.phone,
        classLabel,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return query ? haystack.includes(query) : true;
    });
  }, [search, students]);

  const courseTotals = useMemo(() => {
    const totals = new Map();

    students.forEach((student) => {
      const label = student.class
        ? `${student.class.name || "Course"} · ${student.class.section || "-"}`
        : "Unassigned";

      totals.set(label, (totals.get(label) || 0) + 1);
    });

    return [...totals.entries()]
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);
  }, [students]);

  const totalClasses = courseTotals.length;
  const newEnrollments = students.filter(
    (s) =>
      s.enrolledAt &&
      new Date(s.enrolledAt).getMonth() === new Date().getMonth(),
  ).length;

  const handleDelete = async (studentId) => {
    const confirmed = window.confirm(
      "Delete this student permanently? This cannot be undone.",
    );

    if (!confirmed) return;

    setDeletingId(studentId);

    try {
      await api.delete(`/students/${studentId}`);
      setStudents((prev) => prev.filter((student) => student.id !== studentId));
    } catch {
      window.alert("Unable to delete student right now.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="app-page">
      <section className="app-hero">
        <div>
          <p className="app-hero__eyebrow">Overview</p>
          <h1 className="app-hero__title">Student workspace</h1>
          <p className="app-hero__text">
            Track students, review details, and keep the roster organized in a
            calm, modern dashboard.
          </p>
        </div>
        <div className="app-hero__search">
          <span className="app-search__icon">⌕</span>
          <input
            type="text"
            placeholder="Search by name, ID, class, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="app-search__input"
          />
        </div>
      </section>

      <div className="app-stats">
        {[
          {
            label: "Total students",
            value: students.length,
            sub: "Enrolled",
            color: "text-indigo-600",
          },
          {
            label: "Classes",
            value: totalClasses,
            sub: "Active classes",
            color: "text-emerald-700",
          },
          {
            label: "This month",
            value: newEnrollments,
            sub: "New enrollments",
            color: "text-amber-700",
          },
        ].map((stat) => (
          <div key={stat.label} className="app-stat-card">
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <p className={`text-2xl font-medium ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="app-panel app-panel--courses">
        <div className="app-panel__header">
          <div>
            <span className="app-panel__label">Courses</span>
            <h2 className="app-panel__title">Student totals by course</h2>
          </div>
          <span className="app-panel__meta">{totalClasses} courses</span>
        </div>

        <div className="course-grid">
          {courseTotals.length === 0 ? (
            <div className="course-empty">No courses yet</div>
          ) : (
            courseTotals.map((course) => (
              <div key={course.label} className="course-card">
                <span className="course-card__label">{course.label}</span>
                <strong className="course-card__count">{course.count}</strong>
                <span className="course-card__sub">students enrolled</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="app-panel">
        <div className="app-panel__header">
          <div>
            <span className="app-panel__label">Directory</span>
            <h2 className="app-panel__title">All students</h2>
          </div>
          <span className="app-panel__meta">{filtered.length} visible</span>
        </div>

        <div className="app-table-wrap">
          <table className="app-table">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">
                  Student
                </th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">
                  Class
                </th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">
                  Email
                </th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500">
                  Enrolled
                </th>
                <th className="px-4 py-2.5 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-12 text-gray-400 text-sm"
                  >
                    No students found
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={s.name} />
                        <span className="font-medium text-gray-800">
                          {s.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <ClassBadge
                        name={s.class?.name}
                        section={s.class?.section}
                      />
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {s.email || "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {new Date(s.enrolledAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          to={`/students/${s.id}`}
                          className="text-indigo-600 text-xs font-medium hover:text-indigo-800"
                        >
                          View
                        </Link>
                        <Link
                          to={`/students/${s.id}/edit`}
                          className="text-slate-600 text-xs font-medium hover:text-slate-900"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="text-red-600 text-xs font-medium hover:text-red-800 disabled:opacity-50"
                          onClick={() => handleDelete(s.id)}
                          disabled={deletingId === s.id}
                        >
                          {deletingId === s.id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
