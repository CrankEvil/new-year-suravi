import PageShell from '../components/PageShell'
import { LETTER } from '../config/content'

export default function LetterPage() {
  return (
    <PageShell
      kicker="a letter, just for you"
      title="A letter for you"
      subtitle="Some words are worth keeping close."
      nextPath="/scrapbook"
      nextLabel="little moments ♥"
      pose="reading"
      className="letter-page"
    >
      <article className="letter-paper">
        <p className="letter-greeting">{LETTER.greeting}</p>
        {LETTER.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="letter-signoff">{LETTER.signoff}</p>
        <span className="letter-heart" aria-hidden="true">♥</span>
      </article>
    </PageShell>
  )
}
