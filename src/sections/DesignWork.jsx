import { ArrowUpRight } from 'lucide-react'
import { designs } from '../data/designs'

export default function DesignWork() {
  return <section id="design" className="design-section section-padding">
    <div className="container-custom">
      <div data-section-heading className="studio-section-heading"><div><span className="eyebrow">UI / UX DESIGN</span><h2>Ten interfaces.<br /><span>Go on, use them.</span></h2></div><div className="design-heading-aside"><p>Everyday problems, designed and then coded. Every one is a working screen, not a picture.</p><a href="/design">Open all ten <ArrowUpRight size={16} aria-hidden="true" /></a></div></div>
    </div>
    <div className="design-reel"><ul className="design-track">{designs.map(design => <li key={design.slug} className={`design-card-${design.format}`}><a href={`/design#${design.slug}`}>
      <img src={`/design/${design.slug}.jpg`} alt="" loading="lazy" width={design.format === 'phone' ? 320 : 760} height={design.format === 'phone' ? 600 : 470} />
      <h3>{design.title}</h3><p>{design.summary}</p></a></li>)}</ul></div>
  </section>
}
