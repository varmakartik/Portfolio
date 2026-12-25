import { Plus } from 'lucide-react'
import { notes, statement } from '../data/notes'

export default function HowIThink() {
  return <section id="notes" className="notes-section section-padding">
    <div className="container-custom">
      <h2 data-section-heading className="notes-statement">{statement.split(' ').map((word, index) => <span key={index}>{word} </span>)}</h2>
      <div className="notes-layout">
        <p>Four questions that kept me busy, and what each one taught me.</p>
        <div className="notes-list">{notes.map((note, index) => <details key={note.question} open={index === 0}>
          <summary><h3>{note.question}</h3><Plus size={20} aria-hidden="true" /></summary>
          <div><p>{note.found}</p><p><strong>What I took from it.</strong> {note.learned}</p><a href={note.href}>{note.project}</a></div>
        </details>)}</div>
      </div>
    </div>
  </section>
}
