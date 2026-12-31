import { useNavigate } from 'react-router-dom'
import Snoopy from './Snoopy'

export default function PageShell({
  children,
  kicker,
  title,
  subtitle,
  nextPath,
  nextLabel = 'next ♥',
  pose = 'sitting',
  className = '',
  companion = true,
}) {
  const navigate = useNavigate()
  return (
    <main className={`page-shell ${className}`}>
      <div className="paper-window">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots"><i /><i /><i /></span>
          <span className="browser-address">for-suravi · a little world</span>
          <span className="browser-heart">♥</span>
        </div>
        <div className="paper-sheet">
          <div className="paper-meta"><span>PROJECT SURAVI</span><span>for Suravi ♥</span></div>
          <header className="page-header">
            {kicker && <p className="page-kicker">{kicker}</p>}
            {title && <h1 className="page-title">{title}</h1>}
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </header>
          <div className="page-body">{children}</div>
          {nextPath && (
            <button className="next-btn" type="button" onClick={() => navigate(nextPath)}>
              {nextLabel}
            </button>
          )}
          {companion && <Snoopy pose={pose} size={112} className="page-snoopy" />}
        </div>
      </div>
    </main>
  )
}
