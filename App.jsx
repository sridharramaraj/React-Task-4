import React from "react";
import StudentCard from "./StudentCard";
import "./App.css";

const students = [
  { id: 1, name: "Sridhar", course: "React", isActive: true },
  { id: 2, name: "Gokul", course: "Node.js", isActive: false },
  { id: 3, name: "Karthik", course: "Python", isActive: true },
  { id: 4, name: "Meena", course: "MongoDB", isActive: false },
  { id: 5, name: "Surya", course: "TypeScript", isActive: true },
  { id: 6, name: "Divya", course: "GraphQL", isActive: true },
];

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <p className="header-eyebrow">Department of Engineering</p>
        <h1 className="header-title">Student Registry</h1>
        <p className="header-sub">
          {students.filter((s) => s.isActive).length} Active &nbsp;·&nbsp;{" "}
          {students.filter((s) => !s.isActive).length} Inactive
        </p>
      </header>

      <main className="student-grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </main>
    </div>
  );
}

export default App;