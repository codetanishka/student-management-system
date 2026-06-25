import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Avatar({ name }) {
  const initials = name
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

  useEffect(() => {
    api.get("/students").then((res) => setStudents(res.data));
  }, []);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          {
            label: "Total students",
            value: students.length,
            sub: "Enrolled",
            color: "text-indigo-600",
          },
          {
            label: "Classes",
            value: [...new Set(students.map((s) => s.classId))].length,
            sub: "Active classes",
            color: "text-emerald-700",
          },
          {
            label: "This month",
            value: students.filter(
              (s) =>
                new Date(s.enrolledAt).getMonth() === new Date().getMonth(),
            ).length,
            sub: "New enrollments",
            color: "text-amber-700",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-gray-100 rounded-xl p-4"
          >
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <p className={`text-2xl font-medium ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Table header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-700">All students</span>
        <div className="relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white w-52 focus:outline-none focus:border-indigo-400"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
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
              <th className="px-4 py-2.5"></th>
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
                  <td className="px-4 py-3 text-gray-500">{s.email || "—"}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">
                    {new Date(s.enrolledAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/students/${s.id}`}
                      className="text-indigo-600 text-xs font-medium hover:text-indigo-800"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
