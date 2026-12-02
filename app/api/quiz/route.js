import { NextResponse } from 'next/server'
import { createTransport, escapeHtml, clean, oneLine, isEmail } from '../../../lib/email'

const SITE = 'https://djsmarketingservices.com'
const MAX_ANSWERS = 15

// Mirrors getResult() in components/Quiz.js. The tier is worked out here so a
// request can't put its own text into the email.
function tierFor(score) {
  if (score >= 80) return 'You Are Scaling'
  if (score >= 55) return 'Building Momentum'
  if (score >= 30) return 'Needs a System'
  return 'Time to Build'
}

// Small per-instance limiter. It slows down a single noisy client; a Vercel
// Firewall rate-limit rule is the stronger, cross-instance control.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

function sameSite(req) {
  const origin = req.headers.get('origin')
  if (!origin) return false
  try {
    const host = new URL(origin).hostname
    return host === 'djsmarketingservices.com' || host === 'www.djsmarketingservices.com' || host === 'localhost' || host.endsWith('.vercel.app')
  } catch {
    return false
  }
}

export async function POST(req) {
  if (!sameSite(req)) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 })
  }
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  }

  let body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 })
  }

  const name = oneLine(body?.name, 100)
  const email = clean(body?.email, 254)
  const phone = oneLine(body?.phone, 40)
  const score = Number(body?.score)
  const answers = Array.isArray(body?.answers) ? body.answers.slice(0, MAX_ANSWERS) : []

  if (!name || !isEmail(email) || !Number.isInteger(score) || score < 0 || score > 100) {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 })
  }
  const tier = tierFor(score)

  try {
    const answersHtml = answers.map((a, i) =>
      `<tr>
        <td style="padding:10px 12px;border-bottom:1px solid #eee;font-weight:600;color:#111;width:50%">Q${i + 1}: ${escapeHtml(clean(a?.question, 300))}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#444">${escapeHtml(clean(a?.answer, 300))}</td>
      </tr>`
    ).join('')

    await createTransport().sendMail({
      from: `"DJS Website Quiz" <${process.env.SMTP_USER}>`,
      to: 'marketing@djs90.com',
      replyTo: email,
      subject: `🎯 New Quiz Lead — ${name} scored ${score}/100 (${tier})`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e0e8f0;border-radius:8px;overflow:hidden">
          <div style="background:#0467b1;padding:28px 32px;text-align:center">
            <h1 style="color:#f7e400;font-size:26px;margin:0;letter-spacing:1px">New Quiz Lead — DJS Website</h1>
          </div>
          <div style="padding:28px 32px;background:#f7f9fb">
            <table style="width:100%;border-collapse:collapse;margin-bottom:20px;background:white;border-radius:8px;overflow:hidden;border:1px solid #e0e8f0">
              <tr><td style="padding:12px;background:#0467b1;color:#f7e400;font-weight:900;font-size:13px;letter-spacing:1px;text-transform:uppercase">LEAD INFO</td><td style="padding:12px;background:#0467b1"></td></tr>
              <tr><td style="padding:10px 12px;font-weight:600;border-bottom:1px solid #eee">Name</td><td style="padding:10px 12px;border-bottom:1px solid #eee">${escapeHtml(name)}</td></tr>
              <tr><td style="padding:10px 12px;font-weight:600;border-bottom:1px solid #eee">Email</td><td style="padding:10px 12px;border-bottom:1px solid #eee"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:10px 12px;font-weight:600;border-bottom:1px solid #eee">Phone</td><td style="padding:10px 12px;border-bottom:1px solid #eee">${escapeHtml(phone) || 'Not provided'}</td></tr>
              <tr><td style="padding:10px 12px;font-weight:600;border-bottom:1px solid #eee">Score</td><td style="padding:10px 12px;border-bottom:1px solid #eee;font-weight:800;font-size:18px;color:#0467b1">${score}/100</td></tr>
              <tr><td style="padding:10px 12px;font-weight:600">Result Tier</td><td style="padding:10px 12px;font-weight:700">${tier}</td></tr>
            </table>
            <table style="width:100%;border-collapse:collapse;background:white;border-radius:8px;overflow:hidden;border:1px solid #e0e8f0">
              <tr><td colspan="2" style="padding:12px;background:#111;color:#f7e400;font-weight:900;font-size:13px;letter-spacing:1px;text-transform:uppercase">QUIZ ANSWERS</td></tr>
              ${answersHtml}
            </table>
            <div style="margin-top:24px;text-align:center;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
              <a href="${SITE}/blog" style="display:inline-block;background:#111;color:white;padding:12px 24px;border-radius:4px;text-decoration:none;font-weight:700;font-size:14px">Marketing Insights →</a>
              <a href="${SITE}/playbook" style="display:inline-block;background:#f7e400;color:#c20000;padding:12px 24px;border-radius:4px;text-decoration:none;font-weight:700;font-size:14px">Get BOOST365© Playbook →</a>
            </div>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Quiz email error:', err)
    return NextResponse.json({ ok: false, error: 'Could not send' }, { status: 500 })
  }
}
