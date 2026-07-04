import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../api/axios";

function ScoreBadge({ score }) {
  const color =
    score >= 80
      ? "text-emerald-700 bg-emerald-50"
      : score >= 60
        ? "text-amber-700 bg-amber-50"
        : "text-red-700 bg-red-50";
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {score}
    </span>
  );
}

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api.get(`/students/${id}`).then((res) => setStudent(res.data));
  }, [id]);

  if (!student)
    return (
      <div className="flex items-center justify-center py-24 text-sm text-gray-400">
        Loading...
      </div>
    );

  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const gradeCount = student.grades?.length || 0;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Delete this student permanently? This cannot be undone.",
    );

    if (!confirmed) return;

    setDeleting(true);
    try {
      await api.delete(`/students/${id}`);
      navigate("/");
    } catch {
      window.alert("Unable to delete student right now.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="app-page app-page--detail">
      <Link to="/" className="app-back-link">
        ← Back to students
      </Link>

      <div className="app-panel app-panel--detail">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="app-avatar app-avatar--lg">{initials}</div>
            <div>
              <p className="app-panel__label">Student profile</p>
              <h1 className="app-panel__title">{student.name}</h1>
              <p className="text-xs text-gray-400">
                {student.class?.name} · Section {student.class?.section}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-end">
            <Link
              to={`/students/${id}/edit`}
              className="app-button app-button--secondary"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="app-button app-button--danger"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        <div className="app-detail-grid">
          {[
            { label: "Email", value: student.email || "—" },
            { label: "Phone", value: student.phone || "—" },
            {
              label: "Date of birth",
              value: student.dob
                ? new Date(student.dob).toLocaleDateString("en-IN")
                : "—",
            },
            {
              label: "Enrolled on",
              value: new Date(student.enrolledAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
            },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400 mb-0.5">{item.label}</p>
              <p className="text-sm text-gray-700">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="app-panel app-panel--detail">
        <div className="app-panel__header app-panel__header--stacked">
          <div>
            <span className="app-panel__label">Academic record</span>
            <h2 className="app-panel__title">Grades</h2>
          </div>
          <span className="app-panel__meta">{gradeCount} entries</span>
        </div>

        {gradeCount === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            No grades recorded yet
          </div>
        ) : (
          <table className="app-table">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-6 py-2.5 text-xs font-medium text-gray-500">
                  Subject
                </th>
                <th className="text-left px-6 py-2.5 text-xs font-medium text-gray-500">
                  Term
                </th>
                <th className="text-left px-6 py-2.5 text-xs font-medium text-gray-500">
                  Score
                </th>
              </tr>
            </thead>
            <tbody>
              {student.grades.map((g) => (
                <tr key={g.id} className="border-t border-gray-50">
                  <td className="px-6 py-3 text-gray-700">
                    {g.subjects?.name || "—"}
                  </td>
                  <td className="px-6 py-3 text-gray-500">{g.term}</td>
                  <td className="px-6 py-3">
                    <ScoreBadge score={g.score} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
