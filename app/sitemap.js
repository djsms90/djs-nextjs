// Generates /sitemap.xml. Blog posts come from data/blog-posts.js, so adding a post
// there lists it for search engines with no other step.
import blogPosts from '../data/blog-posts'

const SITE = 'https://djsmarketingservices.com'

// Pages that are not blog posts. Update lastModified when a page's content really changes.
const STATIC_PAGES = [
  { path: '/', lastModified: '2026-10-28', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services/seo', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services/website-design', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/industries', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/industries/real-estate', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/industries/legal', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/industries/mortgage', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/playbook', lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', lastModified: '2026-04-10', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', lastModified: '2026-04-10', changeFrequency: 'yearly', priority: 0.3 },
]

const postLastModified = (post) => post.modified || post.date

export default function sitemap() {
  const posts = blogPosts.map((post) => ({
    url: `${SITE}/blog/${post.slug}`,
    lastModified: postLastModified(post),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  // The blog index changes whenever any post does.
  const blogIndex = {
    url: `${SITE}/blog`,
    lastModified: blogPosts.map(postLastModified).sort().at(-1),
    changeFrequency: 'weekly',
    priority: 0.8,
  }

  const pages = STATIC_PAGES.map(({ path, ...rest }) => ({ url: `${SITE}${path}`, ...rest }))
  return [pages[0], blogIndex, ...pages.slice(1), ...posts]
}
