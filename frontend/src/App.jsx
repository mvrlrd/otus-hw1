import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [questions, setQuestions] = useState(null)
  const [answers, setAnswers] = useState({})
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetch('http://localhost:8000/questions')
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(() => setError(true))
  }, [])

  if (submitted) return <div className="survey"><h1>Thank you!</h1></div>
  if (error) return <div className="survey"><p>Failed to load questions.</p></div>
  if (!questions) return <div className="survey"><p>Loading...</p></div>

  const allAnswered = questions.every(q => answers[q.id]?.trim())

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      answers: questions.map(q => ({ question_id: q.id, value: answers[q.id] }))
    }
    fetch('http://localhost:8000/answers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => { if (res.ok) setSubmitted(true) })
  }

  return (
    <form className="survey" onSubmit={handleSubmit}>
      <h1>Survey</h1>
      {questions.map(q => (
        <div key={q.id} className="question">
          <label>{q.title}</label>
          {q.type === 'text' && (
            <input
              type="text"
              value={answers[q.id] || ''}
              onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })}
            />
          )}
          {q.type === 'single_choice' && (
            <div className="options">
              {q.options.map(opt => (
                <label key={opt}>
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={opt}
                    checked={answers[q.id] === opt}
                    onChange={() => setAnswers({ ...answers, [q.id]: opt })}
                  />
                  {opt}
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
      <button type="submit" disabled={!allAnswered}>Submit</button>
    </form>
  )
}

export default App
