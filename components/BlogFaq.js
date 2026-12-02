import { JsonLd, faqSchema } from '../lib/seo'

/**
 * Questions and answers at the end of a post, always visible (so readers, Google
 * and AI answers all see the same text), plus matching FAQPage markup.
 * faqs: [{ q, a }] with a as plain text.
 */
export default function BlogFaq({ faqs, heading = 'Frequently Asked Questions' }) {
  if (!faqs?.length) return null
  return (
    <section className="article-faq" aria-labelledby="article-faq-title">
      <h2 id="article-faq-title">{heading}</h2>
      {faqs.map((f) => (
        <div className="article-faq-item" key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
      <JsonLd data={faqSchema(faqs)} />
    </section>
  )
}
