import Link from 'next/link'
import PageShell, { BOOKING_URL } from '../components/PageShell'
import styles from './services/services.module.css'

// Next.js adds the noindex tag to 404 responses itself.
export const metadata = {
  title: 'Page Not Found | DJS Marketing Services',
  description: 'This page has moved or no longer exists.',
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <PageShell>
      <section style={{ maxWidth: '720px', margin: '0 auto', padding: '72px 24px 96px', textAlign: 'center' }}>
        <h1 className={styles.h2}>This Page <span>Isn&apos;t Here.</span></h1>
        <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--text-mid)', margin: '16px 0 32px' }}>
          It may have moved, or the link may be out of date. Here are some good places to pick up from.
        </p>
        <p style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 28px', justifyContent: 'center', fontSize: '16px', fontWeight: 700, marginBottom: '36px' }}>
          <Link href="/" className={styles.inlineLink}>Home</Link>
          <Link href="/services/seo" className={styles.inlineLink}>SEO</Link>
          <Link href="/services/website-design" className={styles.inlineLink}>Website design</Link>
          <Link href="/playbook" className={styles.inlineLink}>Free playbook</Link>
          <Link href="/blog" className={styles.inlineLink}>Blog</Link>
        </p>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>Book Free Strategy Call</a>
      </section>
    </PageShell>
  )
}
