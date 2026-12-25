import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { designs } from '../data/designs'
import DesignScreen from './screens'

export default function DesignGallery() {
  useEffect(() => {
    // This page loads after the address is read, so go to a linked design here.
    const slug = window.location.hash.slice(1)
    if (designs.some(design => design.slug === slug)) document.getElementById(slug)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return <main className="design-page">
    <div className="container-custom">
      <nav className="design-page-nav" aria-label="Design gallery"><a className="studio-brand" href="/" aria-label="Kartik Varma home">kv<span>✳</span></a><a href="/#design"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</a></nav>
      <header className="design-page-heading"><h1>Ten interfaces,<br />all of them working.</h1><p>Practice projects I designed and coded to solve everyday problems. Each screen below is live, so use it instead of just looking at it. The names, prices and data are made up.</p></header>
      <ol className="design-index">{designs.map(design => <li key={design.slug}><a href={`#${design.slug}`}>{design.title}</a></li>)}</ol>
      {designs.map(design => <article key={design.slug} id={design.slug} className={`design-entry design-entry-${design.format}`} aria-labelledby={`${design.slug}-title`}>
        <div className={`design-frame design-frame-${design.format}`} data-design={design.slug}><DesignScreen slug={design.slug} /></div>
        <div className="design-notes"><p className="design-kind">{design.kind}</p><h2 id={`${design.slug}-title`}>{design.title}</h2><p className="design-summary">{design.summary}</p><p className="design-try">{design.tryIt}</p>
          <dl><div><dt>The problem</dt><dd>{design.problem}</dd></div><div><dt>What I chose</dt><dd>{design.choice}</dd></div><div><dt>Colour and type</dt><dd><span className="design-swatches" aria-hidden="true">{design.colors.map(color => <i key={color} style={{ background: color }} />)}</span>{design.type}</dd></div></dl></div>
      </article>)}
      <footer className="design-page-end"><h2>Want something like this for your product?</h2><a className="studio-button primary" href="/#freelance">See how I work with clients <ArrowUpRight size={17} aria-hidden="true" /></a></footer>
    </div>
  </main>
}
