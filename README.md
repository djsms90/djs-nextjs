# DJS Marketing Services website

The site at https://djsmarketingservices.com. Next.js (App Router), deployed on Vercel (team "DJSMS 90", project `djs-nextjs`).

## Run it locally

```bash
npm ci
npm run dev          # http://localhost:3000
npm run build        # production build (also checks package-lock.json)
npm run lint
```

`npm run check:seo` checks titles, canonicals, JSON-LD and the sitemap against a running production build (`npm run build && npm start`; set `SEO_CHECK_BASE_URL` to check another host).

## Deploy

Every push to a branch gets a Vercel preview. Merging into `main` deploys the live site. Work on a branch, check the preview, then merge.

## Add a blog post

1. Copy `app/blog/_video-post-template/` to `app/blog/<slug>/`. It is set up for a post made from a YouTube video (player, video markup for Google, FAQ). For a post without a video, delete the video parts.
2. Fill in the details at the top and write the article.
3. Add the post at the **top** of `data/blog-posts.js` (same slug, title and date, plus `modified` when you update it later).

That last step also puts the post on `/blog`, in the homepage's latest posts, in related reading, in `/sitemap.xml` and in `/llms.txt`.

## Where things are

| What | Where |
|---|---|
| Pages | `app/` (one folder per URL) |
| Shared nav, footer, blog layout | `components/` |
| SEO metadata and JSON-LD helpers | `lib/seo.js` |
| Blog post list | `data/blog-posts.js` |
| Sitemap and llms.txt | `app/sitemap.js`, `app/llms.txt/route.js` |
| Styles | `app/globals.css` (nav height and brand colors are variables in `:root`) |
| Quiz lead email | `app/api/quiz/route.js` (sends to marketing@djs90.com) |
| Meta Pixel events (`Lead`, `BookCallClick`, `PlaybookClick`) | `lib/track.js` (the pixel itself loads in `components/ConsentManager.js`) |
| Instagram feed | `app/api/instagram/` (token refreshed daily by the cron in `vercel.json`) |

The intake forms are not in this repo: they live on website.djsmarketingservices.com and marketing.djsmarketingservices.com and submit to Formspree.

## Environment variables (set in Vercel)

| Name | Used for |
|---|---|
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Sending the quiz lead email |
| `INSTAGRAM_ACCESS_TOKEN` | The Instagram feed |
| `CRON_SECRET`, `VERCEL_API_TOKEN`, `VERCEL_TEAM_ID`, `GLOBAL_CONFIG` | The daily Instagram token refresh |
