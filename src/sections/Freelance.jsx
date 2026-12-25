import { ArrowUpRight } from 'lucide-react'
import { freelanceServices, freelanceSteps, freelanceSubject } from '../data/freelance'

export default function Freelance() {
  // The link moves to the contact form; the event fills in its subject line.
  const startProject = () => window.dispatchEvent(new CustomEvent('prefill-contact-subject', { detail: freelanceSubject }))
  return <section id="freelance" className="freelance-section section-padding">
    <div className="container-custom">
      <div data-section-heading className="studio-section-heading"><div><span className="eyebrow">FREELANCE</span><h2>Have a project?<br /><span>Let’s build it.</span></h2></div><p>I take on freelance work alongside my full-time role, for businesses, founders and teams.</p></div>
      <div className="freelance-layout">
        <ul className="freelance-services" aria-label="Freelance services">{freelanceServices.map(service => <li key={service.title}>
          <h3>{service.title}</h3>
          <div><p>{service.description}</p><p className="freelance-proof">See: <a href={service.href}>{service.proof}</a></p></div>
        </li>)}</ul>
        <div className="freelance-process">
          <h3>How it works</h3>
          <ol>{freelanceSteps.map(step => <li key={step.title}><h4>{step.title}</h4><p>{step.description}</p></li>)}</ol>
          <a className="freelance-start" href="#contact" onClick={startProject}>Start a project <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
}
