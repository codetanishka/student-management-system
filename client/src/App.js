import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentList from "./pages/StudentList";
import StudentForm from "./pages/StudentForm";
import StudentDetail from "./pages/StudentDetail";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="app-shell__glow app-shell__glow--one" />
        <div className="app-shell__glow app-shell__glow--two" />
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/students/new" element={<StudentForm />} />
            <Route path="/students/:id/edit" element={<StudentForm />} />
            <Route path="/students/:id" element={<StudentDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
