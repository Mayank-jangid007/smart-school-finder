import { useState } from 'react';
import { schools } from './schools';
import { matchSchools } from './matchSchools';

const areas = ['Whitefield', 'Indiranagar', 'Koramangala', 'JP Nagar', 'Hebbal', 'Electronic City'];

export default function App() {
  // One state object holds all four answers.
  const [answers, setAnswers] = useState({
    classGroup: 'Primary',
    budget: 80000,
    board: 'CBSE',
    area: 'Whitefield',
  });
  const [results, setResults] = useState([]);

  // Update only the field the parent changed.
  function handleChange(event) {
    const { name, value } = event.target;
    setAnswers((prev) => ({
      ...prev,
      [name]: name === 'budget' ? Number(value) : value,
    }));
  }

  // Run the simple matching and show the top 3 schools.
  function handleSubmit(event) {
    event.preventDefault();
    setResults(matchSchools(schools, answers));
  }

  return (
    <main className="page">
      <header className="header">
        <div className="header-inner">
          <div className="topbar">
            <strong>Smart School Finder</strong>
            <span>Demo with sample data</span>
          </div>
          <div className="hero">
            <p className="eyebrow">Find the right school</p>
            <h1>Smart School Finder</h1>
            <p className="subtitle">Answer 4 simple questions and see the schools that fit your child best.</p>
          </div>
        </div>
      </header>

      <div className="content">
      <form className="card form" onSubmit={handleSubmit}>
        <label>
          Child's class
          <select name="classGroup" value={answers.classGroup} onChange={handleChange}>
            <option value="Preschool">Preschool</option>
            <option value="Primary">Primary (Class 1–5)</option>
            <option value="Middle">Middle (Class 6–8)</option>
            <option value="Secondary">Secondary (Class 9–10)</option>
          </select>
        </label>

        <label>
          Yearly budget
          <select name="budget" value={answers.budget} onChange={handleChange}>
            <option value={50000}>Under ₹50,000</option>
            <option value={80000}>Up to ₹80,000</option>
            <option value={120000}>Up to ₹1,20,000</option>
            <option value={200000}>Above ₹1,20,000</option>
          </select>
        </label>

        <label>
          Board
          <select name="board" value={answers.board} onChange={handleChange}>
            <option value="CBSE">CBSE</option>
            <option value="ICSE">ICSE</option>
            <option value="State">State Board</option>
            <option value="Montessori">Montessori</option>
          </select>
        </label>

        <label>
          Your area
          <select name="area" value={answers.area} onChange={handleChange}>
            {areas.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </label>

        <button type="submit">Find Schools</button>
      </form>

      {results.length > 0 && (
        <section className="results">
          <h2>Best matches for your child</h2>
          <div className="grid">
            {results.map((school, index) => (
              <article className="card school" key={school.id}>
                <div className="school-top">
                  <span className="rank">#{index + 1}</span>
                  <span className="score">{school.score}% match</span>
                </div>
                <h3>{school.name}</h3>
                <p>{school.area} · {school.board}</p>
                <p className="fee">₹{school.fee.toLocaleString('en-IN')} / year</p>
                <ul>
                  {school.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
                <div className="tags">
                  {school.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <footer>Built as a small product demo. School names and fees are sample data.</footer>
      </div>
    </main>
  );
}
