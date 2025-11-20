import React from 'react'
import '../styles/index.css'

export default function StudentCard({ name, rollNumber, course, email, skills, isActive }) {
  return (
    <article className={`student-card ${isActive ? 'active' : 'inactive'}`}>
      <div className="card-head">
        <h3>{name}</h3>
        <span className="badge">{isActive ? 'Active' : 'Inactive'}</span>
      </div>
      <div className="card-body">
        <p><strong>Roll:</strong> {rollNumber}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>
        <div className="skills">
          <strong>Skills:</strong>
          <ul>
            {skills.map((s, i) => (
              <li key={`${rollNumber}-skill-${i}`}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
