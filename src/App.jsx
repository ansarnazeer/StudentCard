import React from 'react'
import StudentCard from './components/StudentCard'
import { activeStudents, alumni } from './data/students'
import './styles/index.css'

function mostCommonSkill(allStudents) {
  const freq = {}
  allStudents.forEach(s => {
    s.skills.forEach(skill => {
      const k = skill.toLowerCase()
      freq[k] = (freq[k] || 0) + 1
    })
  })
  const entries = Object.entries(freq)
  if (entries.length === 0) return '—'
  entries.sort((a,b)=> b[1]-a[1])
  return entries[0][0]
}

export default function App() {
  const all = [...activeStudents, ...alumni]
  const total = all.length
  const activeCount = activeStudents.length
  const alumniCount = alumni.length
  const commonSkill = mostCommonSkill(all)

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch — Student Portal</p>
      </header>

      <section className="stats">
        <h2>Directory Statistics</h2>
        <ul>
          <li>Total students: <strong>{total}</strong></li>
          <li>Active students: <strong>{activeCount}</strong></li>
          <li>Alumni: <strong>{alumniCount}</strong></li>
          <li>Most common skill: <strong>{commonSkill}</strong></li>
        </ul>
      </section>

      <section className="list-section">
        <h2>Active Students</h2>
        <div className="cards">
          {activeStudents.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <section className="list-section">
        <h2>Alumni</h2>
        <div className="cards">
          {alumni.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>Institute: Example Institute of Web Dev</div>
        <div>Contact: students@example.edu</div>
        <div>© {new Date().getFullYear()} Student Portal</div>
      </footer>
    </div>
  )
}
