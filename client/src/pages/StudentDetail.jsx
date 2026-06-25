import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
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
  const [student, setStudent] = useState(null);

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

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <Link
        to="/"
        className="text-xs text-gray-400 hover:text-gray-600 mb-6 inline-block"
      >
        ← Back to students
      </Link>

      {/* Profile card */}
      <div className="bg-white border border-gray-100 rounded-xl p-6 mb-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 font-medium text-sm flex items-center justify-center">
            {initials}
          </div>
          <div>
            <h1 className="text-base font-medium text-gray-800">
              {student.name}
            </h1>
            <p className="text-xs text-gray-400">
              {student.class?.name} · Section {student.class?.section}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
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

      {/* Grades card */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="text-sm font-medium text-gray-700">Grades</h2>
        </div>

        {student.grades.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            No grades recorded yet
          </div>
        ) : (
          <table className="w-full text-sm">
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
                  <td className="px-6 py-3 text-gray-700">{g.subject.name}</td>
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
