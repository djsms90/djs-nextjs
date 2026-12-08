import './playbook-access.css'

export const metadata = {
  title: 'BOOST365© Playbook: The 5-Pillar Marketing System | DJS Marketing',
  description: 'Read the BOOST365© Marketing Playbook — the 5-pillar system (Branding, Optimization, Outreach, Sales Funnels, Tracking) used by niche service professionals to build consistent leads, convert prospects, and scale revenue.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://djsmarketingservices.com/playbook/access' },
  openGraph: {
    type: 'website',
    url: 'https://djsmarketingservices.com/playbook/access',
    title: 'BOOST365© Playbook — The 5-Pillar Marketing System',
    description: 'The complete marketing playbook for niche service professionals. Five pillars. One system. Consistent leads.',
    images: [{ url: 'https://djsmarketingservices.com/og-image-v2.jpg', width: 1200, height: 630 }],
    siteName: 'DJS Marketing Services',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BOOST365© Playbook — The 5-Pillar Marketing System',
    description: 'The complete marketing playbook for niche service professionals. Five pillars. One system.',
    images: ['https://djsmarketingservices.com/og-image-v2.jpg'],
  },
}

const playbookSchema = {
  '@context': 'https://schema.org',
  '@type': 'DigitalDocument',
  '@id': 'https://djsmarketingservices.com/playbook/access/#document',
  name: 'BOOST365© Marketing Playbook',
  description: 'A free, actionable marketing framework covering five pillars: Branding, Optimization, Outreach, Sales Funnels, and Tracking. Designed for niche service professionals including real estate agents, mortgage originators, attorneys, and local service businesses.',
  author: {
    '@type': 'Person',
    name: 'Danny Sweis',
    jobTitle: 'Founder & CEO',
    worksFor: { '@id': 'https://djsmarketingservices.com/#organization' },
  },
  publisher: { '@id': 'https://djsmarketingservices.com/#organization' },
  isPartOf: { '@id': 'https://djsmarketingservices.com/#website' },
  about: [
    { '@type': 'Thing', name: 'Digital Marketing Strategy' },
    { '@type': 'Thing', name: 'Lead Generation' },
    { '@type': 'Thing', name: 'Search Engine Optimization' },
    { '@type': 'Thing', name: 'Sales Funnel Optimization' },
    { '@type': 'Thing', name: 'Marketing Analytics' },
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Niche service professionals — real estate agents, mortgage originators, attorneys, financial advisors, and local service businesses',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://djsmarketingservices.com' },
    { '@type': 'ListItem', position: 2, name: 'BOOST365© Playbook', item: 'https://djsmarketingservices.com/playbook' },
    { '@type': 'ListItem', position: 3, name: 'Read the Playbook', item: 'https://djsmarketingservices.com/playbook/access' },
  ],
}

export default function PlaybookAccessLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(playbookSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  )
}
