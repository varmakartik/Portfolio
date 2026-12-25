import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { products } from '../data/products'

function Stack({ items }) {
  return <ul className="product-stack" aria-label="Built with">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

// An invented sale from an invented store: shows the idea without exposing client data.
function SampleReceipt() {
  return <figure className="receipt-scene">
    <div className="receipt-paper">
      <p className="receipt-store">Sample Store</p>
      <dl>
        <div><dt>Cotton shirt</dt><dd>₹1,299</dd></div>
        <div><dt>Canvas belt</dt><dd>₹449</dd></div>
        <div><dt>Socks, pack of 3</dt><dd>₹252</dd></div>
        <div className="receipt-total"><dt>Total</dt><dd>₹2,000</dd></div>
      </dl>
      <p>Thank you for shopping with us.</p>
    </div>
    <figcaption>Illustration with sample data</figcaption>
  </figure>
}

export default function Products() {
  const { receipt, central, kai } = products
  return <section id="products" className="products-section section-padding">
    <div className="container-custom">
      <div data-section-heading className="studio-section-heading"><div><span className="eyebrow">PRODUCTS I’VE DEVELOPED</span><h2>Built for work.<br /><span>Used at work.</span></h2></div><p>Software I’ve designed and developed for retail businesses, and the assistant that runs on this site.</p></div>
      <article className="product-lead" aria-labelledby="product-receipt">
        <SampleReceipt />
        <div className="product-copy">
          <h3 id="product-receipt">{receipt.title}</h3>
          <p className="product-context">{receipt.context}</p>
          <p>{receipt.description}</p>
          <ul className="product-points">{receipt.points.map(point => <li key={point}><Check size={16} aria-hidden="true" />{point}</li>)}</ul>
          <Stack items={receipt.stack} />
        </div>
      </article>
      <div className="product-pair">
        <article className="product-copy" aria-labelledby="product-central">
          <h3 id="product-central">{central.title}</h3>
          <p className="product-context">{central.context}</p>
          <p>{central.description}</p>
          <Stack items={central.stack} />
        </article>
        <article className="product-copy" aria-labelledby="product-kai">
          <h3 id="product-kai">{kai.title}</h3>
          <p className="product-context">{kai.context}</p>
          <p>{kai.description}</p>
          <Stack items={kai.stack} />
          <button type="button" className="product-action" onClick={() => window.dispatchEvent(new Event('open-portfolio-chat'))}><MessageCircle size={17} aria-hidden="true" />Ask KAI a question</button>
        </article>
      </div>
      <p className="product-note">E-Receipt is a commercial product, so its code and client details are private. <a href="#contact">Ask me about how it works <ArrowUpRight size={15} aria-hidden="true" /></a></p>
    </div>
  </section>
}
