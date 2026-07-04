import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import api from "../api/axios";

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    classId: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditMode) return;

    setLoading(true);
    api
      .get(`/students/${id}`)
      .then((res) => {
        const student = res.data;
        setForm({
          name: student.name || "",
          dob: student.dob
            ? new Date(student.dob).toISOString().slice(0, 10)
            : "",
          email: student.email || "",
          phone: student.phone || "",
          classId: student.classId ? String(student.classId) : "",
        });
      })
      .catch(() => setError("Unable to load this student right now."))
      .finally(() => setLoading(false));
  }, [id, isEditMode]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isEditMode) {
        await api.put(`/students/${id}`, form);
      } else {
        await api.post("/students", form);
      }
      navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.error || "Unable to save student right now.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-page app-page--form">
      <Link to="/" className="app-back-link">
        ← Back to students
      </Link>

      <div className="app-panel app-panel--narrow">
        <div className="app-panel__header app-panel__header--stacked">
          <div>
            <span className="app-panel__label">Enrollment</span>
            <h1 className="app-panel__title">
              {isEditMode ? "Edit student" : "Add new student"}
            </h1>
          </div>
          <p className="app-panel__description">
            {isEditMode
              ? "Update the student profile and class assignment."
              : "Capture the basic student profile and assign them to a class."}
          </p>
        </div>

        {error ? <div className="app-alert">{error}</div> : null}

        <form onSubmit={handleSubmit} className="app-form">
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
            <div key={field.name} className="app-field">
              <label className="app-field__label">
                {field.label}{" "}
                {field.required && <span className="text-red-400">*</span>}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required={field.required}
                className="app-input"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="app-button app-button--primary app-button--block"
          >
            {loading
              ? "Saving..."
              : isEditMode
                ? "Update student"
                : "Save student"}
          </button>
        </form>
      </div>
    </div>
  );
}
