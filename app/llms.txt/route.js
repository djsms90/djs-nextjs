// Serves /llms.txt (https://llmstxt.org): a short plain-text guide that helps AI
// assistants describe the business correctly. Blog posts come from
// data/blog-posts.js, so new posts are listed automatically. Keep the facts here in
// step with the pages they summarize.
import blogPosts from '../../data/blog-posts'

export const dynamic = 'force-static'

const SITE = 'https://djsmarketingservices.com'

const link = (path, title, note) => `- [${title}](${SITE}${path})${note ? `: ${note}` : ''}`

export function GET() {
  const body = [
    '# DJS Marketing Services',
    '',
    '> Done-for-you marketing systems that turn expertise into leads and revenue for niche service businesses. SEO, AEO and GEO, paid ads, social media and website design. Based in San Diego, serving clients worldwide.',
    '',
    'DJS Marketing Services (DJSMS) was founded in San Diego in 2024 by Danny Sweis, Founder & CEO. Its work is built on BOOST365©, a five-pillar marketing system for niche service professionals.',
    '',
    'Contact: marketing@djs90.com, +1 619-928-4669. Book a free 30-minute strategy call: https://meetings-na2.hubspot.com/sweis',
    '',
    '## Services',
    '',
    link('/services/seo', 'SEO, AEO & GEO', 'get found on Google, get cited by AI answers, and turn searchers into clients with the BOOST365© system'),
    link('/services/website-design', 'Website design', 'websites for service businesses that explain what you do in seconds and turn visitors into booked calls'),
    '- Paid advertising on Meta, Google, LinkedIn and TikTok',
    '- Social media content and management',
    '- AI-powered marketing systems: content production, campaign optimization and AEO positioning',
    '',
    '## Industries',
    '',
    link('/industries/real-estate', 'Real estate agents', 'probate, divorce and other niches; video, SEO, funnels and follow-up'),
    link('/industries/legal', 'Bar associations and law firms', 'clear websites, member communication and event promotion'),
    link('/industries/mortgage', 'Loan officers and mortgage teams', 'video-first content, social and follow-up for borrower and referral partner leads'),
    '',
    '## Key pages',
    '',
    link('/', 'Home'),
    link('/about', 'About Danny Sweis'),
    link('/playbook', 'BOOST365© Marketing Playbook', 'free download of the five-pillar system'),
    link('/blog', 'Blog', 'paid ads, SEO, AEO, social media, video and AI-powered marketing'),
    '',
    '## Articles',
    '',
    ...blogPosts.map((p) => link(p.href, p.title, p.desc)),
    '',
  ].join('\n')

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
