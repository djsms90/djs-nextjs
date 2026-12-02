// DJS Marketing Services — Blog Posts Registry
// Add new posts at the TOP of this array to keep most recent first.
// date: first published. modified: last real content update (optional). Both feed
// the sitemap (app/sitemap.js), so a new post here is listed for Google automatically.
// The homepage automatically shows the first 3.

// cluster groups posts on the same topic. Posts in a cluster link to each other
// and to the cluster's pillar post, which keeps them from competing for the same searches.
export const clusters = {
  'ai-search': {
    pillar: 'aeo',
    service: { href: '/services/seo', label: 'SEO, AEO & GEO services' },
  },
  'paid-ads': {
    pillar: null,
    service: { href: '/industries', label: 'Marketing systems for your industry' },
  },
}

const blogPosts = [
  {
    date: '2026-08-11',
    tag: 'SEO & AEO',
    title: 'Zero-Click Search Is Here: How to Win When Nobody Clicks',
    desc: 'Nearly 7 in 10 U.S. Google searches now end without a click. Here is how to make zero-click search work for your business instead of against it.',
    href: '/blog/zero-click-search',
    slug: 'zero-click-search',
    modified: '2026-10-28',
    cluster: 'ai-search',
  },
  {
    date: '2026-05-09',
    tag: 'Paid Advertising',
    title: 'Meta Just Made AI the Default for All Ads: Should You Let It Run Yours?',
    desc: 'Meta expanded its AI Business Assistant to every advertiser and made Advantage+ automation the default for all new campaigns. Here is what that means for your budget and brand.',
    href: '/blog/meta-ai-ads',
    slug: 'meta-ai-ads',
    cluster: 'paid-ads',
  },
  {
    date: '2026-04-28',
    tag: 'SEO & GEO',
    title: 'GEO vs SEO: The New Optimization Game Your Competitors Do Not Know About',
    desc: 'SEO gets you ranked. GEO gets you cited by AI. Learn what Generative Engine Optimization is and how to start winning in AI search before your competitors figure it out.',
    href: '/blog/geo-vs-seo',
    slug: 'geo-vs-seo',
    modified: '2026-10-28',
    cluster: 'ai-search',
  },
  {
    date: '2026-04-21',
    tag: 'SEO & AEO',
    title: 'Google AI Overviews Are Stealing Your Clicks: Here Is How to Fight Back',
    desc: 'AI Overviews are answering questions before users click anything. Here is the strategy to get your brand cited inside those answers instead of buried below them.',
    href: '/blog/ai-overviews',
    slug: 'ai-overviews',
    modified: '2026-10-28',
    cluster: 'ai-search',
  },
  {
    date: '2026-04-10',
    tag: 'SEO & AEO',
    title: 'What Is Answer Engine Optimization and Why Your Clients Need It Now',
    desc: 'How we are getting clients appearing in AI-generated search answers before competitors know AEO exists. The shift from search engines to answer engines is already here.',
    href: '/blog/aeo',
    slug: 'aeo',
    modified: '2026-10-28',
    cluster: 'ai-search',
  },
]

export default blogPosts
