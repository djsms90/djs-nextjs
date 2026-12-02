// TEMPLATE for a blog post made from a YouTube video. The "_" folder keeps it off the site.
//
// To publish a new video post:
// 1. Copy this folder to app/blog/<slug>/ (e.g. app/blog/probate-cash-offers/).
// 2. Fill in POST and VIDEO below, then write the article in the body.
// 3. Add the post at the TOP of data/blog-posts.js (same slug, title, date). That also
//    puts it on the blog page, the homepage's latest posts and the sitemap.
// 4. Check it on the Vercel preview, then merge.
import BlogLayout from '../../../components/BlogLayout'
import YouTubeEmbed from '../../../components/YouTubeEmbed'
import BlogFaq from '../../../components/BlogFaq'
import { blogMeta, articleSchema, blogBreadcrumb, videoSchema, youtubeThumbnail, JsonLd } from '../../../lib/seo'

const POST = {
  slug: 'replace-with-slug',
  title: 'Replace With the On-Page Headline',
  seoTitle: 'Shorter Search Title (under 60 characters)',
  description: 'One or two sentences, under 160 characters, saying what the reader gets.',
  date: '2026-01-01', // published on the site
  category: 'SEO & AEO',
  readTime: '8 min read',
  wordCount: 1200,
}

const VIDEO = {
  id: 'YOUTUBE_VIDEO_ID', // the part after watch?v=
  title: 'The video title as it appears on YouTube',
  description: 'The first lines of the YouTube description.',
  uploadDate: '2026-01-01', // published on YouTube
  duration: 'PT12M30S', // 12 min 30 s
  // Chapters from the YouTube description; start is in seconds.
  chapters: [
    { name: 'Intro', start: 0 },
    { name: 'First topic', start: 75 },
  ],
}

// Real questions viewers ask; answers are plain text and appear on the page as written.
const FAQS = [
  { q: 'A question a client actually asks?', a: 'A direct two- or three-sentence answer.' },
]

export const metadata = blogMeta({ ...POST, image: youtubeThumbnail(VIDEO.id) })

export default function Page() {
  return (
    <>
      <JsonLd data={[
        articleSchema({ ...POST, image: youtubeThumbnail(VIDEO.id) }),
        blogBreadcrumb(POST),
        videoSchema(VIDEO),
      ]} />
      <BlogLayout title={POST.title} tag={POST.category} date="January 1, 2026" readTime={POST.readTime} slug={POST.slug}>
        <p>Open with the problem the video solves, in the reader&apos;s words.</p>

        <YouTubeEmbed id={VIDEO.id} title={VIDEO.title} />

        <h2>First Section</h2>
        <p>Turn each chapter of the video into a section: the point, an example, what to do.</p>

        <BlogFaq faqs={FAQS} />
      </BlogLayout>
    </>
  )
}
