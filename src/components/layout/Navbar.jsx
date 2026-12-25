import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { personalInfo } from '../../data/personalInfo'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { sectionLinks } from '../../utils/sectionNavigation'
import QuickFind from '../ui/QuickFind'

// Everything else goes in the More menu. The logo is the link home.
const primaryIds = ['experience', 'products', 'projects', 'design', 'freelance', 'contact']
const descriptions = {
  skills: 'Languages, frameworks and tools',
  github: 'Contributions over the last year',
  'ai-lab': 'Images and films made with AI',
  notes: 'Problems I chased, and what I learned',
  education: 'Degree, certificate and languages',
}
const primary = sectionLinks.filter(([, id]) => primaryIds.includes(id))
const more = sectionLinks.filter(([, id]) => id !== 'hero' && !primaryIds.includes(id))

export default function Navbar() {
  const active = useSectionNavigation()
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const toggleRef = useRef(null)
  const moreRef = useRef(null)
  const moreButtonRef = useRef(null)
  useEffect(() => {
    if (!open) return
    const closeOnEscape = event => { if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus() } }
    const closeOnResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnResize)
    return () => { document.removeEventListener('keydown', closeOnEscape); window.removeEventListener('resize', closeOnResize) }
  }, [open])
  useEffect(() => {
    if (!moreOpen) return
    const closeOnEscape = event => { if (event.key === 'Escape') { setMoreOpen(false); moreButtonRef.current?.focus() } }
    const closeOutside = event => { if (!moreRef.current?.contains(event.target)) setMoreOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [moreOpen])
  const close = () => { setOpen(false); setMoreOpen(false) }
  const current = id => active === id ? 'location' : undefined
  const marker = <motion.span layoutId="nav-marker" className="nav-marker" />
  const moreActive = more.some(([, id]) => id === active)
  return (
    <header className="studio-nav">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="container-custom nav-inner">
        <a href="#hero" className="studio-brand" aria-label="Kartik Varma home" onClick={close}>kv<span>✳</span></a>
        <nav aria-label="Main navigation" className="desktop-navigation">
          {primary.map(([label, id]) => <a key={id} href={`#${id}`} onClick={close} aria-current={current(id)}>{label}{active === id && marker}</a>)}
          <div className="nav-more" ref={moreRef}>
            <button ref={moreButtonRef} type="button" aria-expanded={moreOpen} aria-controls="more-navigation" className={moreActive ? 'is-active' : ''} onClick={() => setMoreOpen(!moreOpen)}>More<ChevronDown size={15} aria-hidden="true" />{moreActive && marker}</button>
            <AnimatePresence>{moreOpen && <motion.ul id="more-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>
              {more.map(([label, id]) => <li key={id}><a href={`#${id}`} onClick={close} aria-label={label} aria-current={current(id)}><strong>{label}</strong><span>{descriptions[id]}</span></a></li>)}
            </motion.ul>}</AnimatePresence>
          </div>
        </nav>
        <div className="nav-actions">
          <QuickFind />
          <a href={personalInfo.resumeUrl} download="Kartik_Varma_Resume.pdf" className="nav-resume">Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button ref={toggleRef} className="nav-toggle" aria-label={open ? 'Close' : 'Toggle menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <AnimatePresence>{open && <motion.nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-navigation" data-lenis-prevent initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
        <div className="mobile-primary">{primary.map(([label, id]) => <a key={id} href={`#${id}`} onClick={close} aria-current={current(id)}>{label}</a>)}</div>
        <div className="mobile-more">{more.map(([label, id]) => <a key={id} href={`#${id}`} onClick={close} aria-current={current(id)}>{label}</a>)}</div>
      </motion.nav>}</AnimatePresence>
    </header>
  )
}
