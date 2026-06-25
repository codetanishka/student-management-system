import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function StudentForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    classId: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await api.post("/students", form);
    navigate("/");
  };

  return (
    <div className="max-w-lg mx-auto py-10 px-4">
      <Link
        to="/"
        className="text-xs text-gray-400 hover:text-gray-600 mb-6 inline-block"
      >
        ← Back to students
      </Link>

      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <h1 className="text-base font-medium text-gray-800 mb-6">
          Add new student
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: "Full name", name: "name", type: "text", required: true },
            {
              label: "Date of birth",
              name: "dob",
              type: "date",
              required: true,
            },
            { label: "Email address", name: "email", type: "email" },
            { label: "Phone number", name: "phone", type: "text" },
            {
              label: "Class ID",
              name: "classId",
              type: "text",
              required: true,
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                {field.label}{" "}
                {field.required && <span className="text-red-400">*</span>}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required={field.required}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-400 bg-white text-gray-800"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-indigo-700 mt-2 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save student"}
          </button>
        </form>
      </div>
    </div>
  );
}
