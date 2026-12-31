import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function ClosingPage() {
  return (
    <PageShell
      kicker="the little world is always here"
      title="Goodnight, little world"
      subtitle="Thank you for being here, Suravi."
      pose="sleeping"
      className="closing-page"
    >
      <div className="closing-message">
        <p>A little world made with love — photographs, videos, and my heart.</p>
        <p>Hajur lai nai dinrat samjinxu.</p>
        <p className="closing-sign">Made by Arun, for Suravi — hamesha. ♥</p>
        <Link className="paper-button" to="/">come back anytime ♥</Link>
      </div>
    </PageShell>
  )
}
