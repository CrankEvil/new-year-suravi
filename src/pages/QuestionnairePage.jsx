import { useState } from 'react'
import PageShell from '../components/PageShell'
import { GOOGLE_FORM_URL, QUESTIONS } from '../config/content'

const configured = Boolean(GOOGLE_FORM_URL && !GOOGLE_FORM_URL.includes('YOUR_FORM_ID'))

export default function QuestionnairePage() {
  const [answers, setAnswers] = useState({})
  const [saved, setSaved] = useState(false)

  const saveOnDevice = () => {
    try {
      localStorage.setItem('suravi-questionnaire', JSON.stringify(answers))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  return (
    <PageShell
      kicker="a few things I'd love to know..."
      title="A few things I'd love to know..."
      subtitle="Every answer is optional. Write only what feels right."
      nextPath="/final"
      nextLabel="one last question ♥"
      pose="reading"
      className="questions-page"
    >
      <div className="question-list">
        {QUESTIONS.map((question, index) => (
          <label className="question-item" key={question} htmlFor={`question-${index}`}>
            <span><b>{index + 1}.</b> {question}</span>
            <textarea
              id={`question-${index}`}
              rows={index === 5 ? 4 : 2}
              value={answers[index] || ''}
              onChange={(event) => { setAnswers((current) => ({ ...current, [index]: event.target.value })); setSaved(false) }}
              placeholder="write here..."
            />
          </label>
        ))}
      </div>
      <div className="question-actions">
        <button type="button" className="paper-button" onClick={saveOnDevice}>Save on this device ♥</button>
        {configured && <a className="paper-button" href={GOOGLE_FORM_URL} target="_blank" rel="noreferrer">Open Google Form ♥</a>}
        {saved && <p className="form-status" role="status">Answers saved on this device. Nothing was submitted to Google.</p>}
      </div>
    </PageShell>
  )
}
