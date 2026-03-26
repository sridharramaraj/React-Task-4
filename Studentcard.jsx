// StudentCard.jsx
import React from "react";

const StudentCard = ({ student }) => {
  const { name, course, isActive } = student;

  return (
    <div className="student-card">
      <div className="card-top">
        <div className="avatar">{name.charAt(0)}</div>
        <span className={`status-badge ${isActive ? "active" : "inactive"}`}>
          {isActive ? "● Active" : "○ Inactive"}
        </span>
      </div>
      <div className="card-body">
        <h2 className="student-name">{name}</h2>
        <div className="course-tag">
          <span className="course-label">Course</span>
          <span className="course-value">{course}</span>
        </div>
      </div>
      <div className="card-glow" />
    </div>
  );
};

export default StudentCard;