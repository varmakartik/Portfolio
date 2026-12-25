import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Search } from 'lucide-react'
import { designs } from '../../data/designs'
import { personalInfo } from '../../data/personalInfo'
import { projects } from '../../data/projects'
import { getLenis } from '../../hooks/useLenis'
import { sectionLinks } from '../../utils/sectionNavigation'

const openChat = () => window.dispatchEvent(new Event('open-portfolio-chat'))
const items = [
  ...sectionLinks.map(([label, id]) => ({ label, group: 'Section', href: `#${id}` })),
  { label: 'Ask KAI a question', group: 'Action', run: openChat },
  { label: 'Download resume', group: 'Action', href: personalInfo.resumeUrl, download: 'Kartik_Varma_Resume.pdf' },
  { label: 'Email Kartik', group: 'Action', href: `mailto:${personalInfo.email}` },
  ...projects.map(project => ({ label: project.title, group: 'Project', words: project.tags.join(' '), href: '#projects' })),
  ...designs.map(design => ({ label: design.title, group: 'Design', words: design.summary, href: `/design#${design.slug}` })),
]

export default function QuickFind() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const returnRef = useRef(null)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = items.filter(item => words.every(word => `${item.label} ${item.group} ${item.words || ''}`.toLowerCase().includes(word)))

  useEffect(() => {
    const onKeyDown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(current => !current) }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])
  useEffect(() => {
    if (!open) return
    returnRef.current = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    setQuery('')
    setIndex(0)
    inputRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      getLenis()?.start()
      returnRef.current?.focus?.({ preventScroll: true })
    }
  }, [open])
  useEffect(() => { listRef.current?.children[index]?.scrollIntoView?.({ block: 'nearest' }) }, [index])

  const choose = item => {
    if (!item) return
    setOpen(false)
    // Wait for scrolling to be unlocked, then follow the link like a normal click.
    setTimeout(() => {
      if (item.run) { item.run(); return }
      const link = document.createElement('a')
      link.href = item.href
      if (item.download) link.download = item.download
      document.body.append(link)
      link.click()
      link.remove()
    })
  }
  const onKeyDown = event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setOpen(false) }
    else if (event.key === 'Tab') event.preventDefault()
    else if (event.key === 'Enter') { event.preventDefault(); choose(results[index]) }
    else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length) {
      event.preventDefault()
      setIndex((index + (event.key === 'ArrowDown' ? 1 : results.length - 1)) % results.length)
    }
  }

  return <>
    <button type="button" className="nav-find" aria-label="Find anything" title="Find anything (Ctrl K)" onClick={() => setOpen(true)}><Search size={18} aria-hidden="true" /></button>
    {open && createPortal(<div className="find-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false) }}>
      <div className="find-dialog" role="dialog" aria-modal="true" aria-label="Find anything" onKeyDown={onKeyDown} data-lenis-prevent>
        <div className="find-field"><Search size={19} aria-hidden="true" /><input ref={inputRef} role="combobox" aria-label="Search the portfolio" aria-expanded="true" aria-controls="find-results" aria-activedescendant={results[index] ? `find-${index}` : undefined} autoComplete="off" placeholder="Search sections, projects and designs" value={query} onChange={event => { setQuery(event.target.value); setIndex(0) }} /><button type="button" tabIndex={-1} onClick={() => setOpen(false)}>Close</button></div>
        <ul id="find-results" ref={listRef} role="listbox" aria-label="Results">{results.map((item, position) => <li key={`${item.group}-${item.label}`} id={`find-${position}`} role="option" aria-selected={position === index} onMouseMove={() => setIndex(position)} onClick={() => choose(item)}><span>{item.label}</span><span>{item.group}</span></li>)}</ul>
        {!results.length && <p role="status">Nothing matches “{query}”. Try a technology, such as React.</p>}
      </div>
    </div>, document.body)}
  </>
}
