import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { createTransport, escapeHtml, clean, oneLine, isEmail } from '../../../lib/email'

const MAX_FIELDS = 60
const MAX_KEY = 100
const MAX_VALUE = 4000

function tokenMatches(header, token) {
  const expected = Buffer.from(`Bearer ${token}`)
  const given = Buffer.from(header)
  return given.length === expected.length && timingSafeEqual(given, expected)
}

export async function POST(req) {
  // The token lives only in the INTAKE_WEBHOOK_TOKEN environment variable.
  const token = process.env.INTAKE_WEBHOOK_TOKEN
  if (!token) {
    console.error('Intake webhook: INTAKE_WEBHOOK_TOKEN is not set')
    return NextResponse.json({ error: 'Not configured' }, { status: 500 })
  }
  if (!tokenMatches(req.headers.get('authorization') || '', token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let data
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  const submission = data?.submission || data
  if (!submission || typeof submission !== 'object' || Array.isArray(submission)) {
    return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
  }

  try {
    const receivedAt = new Date().toISOString()
    const fields = Object.entries(submission)
      .filter(([key]) => !key.startsWith('_'))
      .slice(0, MAX_FIELDS)
      .map(([key, val]) => [clean(key, MAX_KEY), clean(val, MAX_VALUE)])

    const fieldRows = fields
      .map(([key, val]) =>
        `<tr>
          <td style="padding:10px 12px;border-bottom:1px solid #eee;font-weight:600;color:#111;width:40%;white-space:nowrap">${escapeHtml(key)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#444;white-space:pre-wrap">${escapeHtml(val) || 'Not provided'}</td>
        </tr>`
      ).join('')

    const businessName = oneLine(submission['Business Name'] || submission.business_name) || 'New Lead'
    const rawEmail = clean(submission['Email'] || submission.email, 254)
    const email = isEmail(rawEmail) ? rawEmail : ''

    await createTransport().sendMail({
      from: `"DJS Intake Form" <${process.env.SMTP_USER}>`,
      to: 'danny@djs90.com',
      ...(email && { replyTo: email }),
      subject: `📋 New Intake Submission — ${businessName}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;border:1px solid #e0e8f0;border-radius:8px;overflow:hidden">
          <div style="background:#0467b1;padding:28px 32px">
            <h1 style="color:#f7e400;font-size:24px;margin:0;letter-spacing:1px">New Intake Form Submission</h1>
            <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:14px">Received: ${receivedAt}</p>
          </div>
          <div style="padding:28px 32px;background:#f7f9fb">
            <div style="background:white;border-radius:8px;border:1px solid #e0e8f0;margin-bottom:20px;overflow:hidden">
              <div style="background:#111;padding:12px 16px">
                <span style="color:#f7e400;font-weight:900;font-size:12px;letter-spacing:2px;text-transform:uppercase">Submission Details</span>
              </div>
              <table style="width:100%;border-collapse:collapse">
                ${fieldRows}
              </table>
            </div>
            <div style="text-align:center;margin-top:20px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
              ${email ? `<a href="mailto:${encodeURIComponent(email).replace('%40', '@')}" style="display:inline-block;background:#0467b1;color:white;padding:12px 24px;border-radius:4px;text-decoration:none;font-weight:700;font-size:14px">Reply to ${escapeHtml(businessName)}</a>` : ''}
              <a href="https://meetings-na2.hubspot.com/sweis" style="display:inline-block;background:#f7e400;color:#c20000;padding:12px 24px;border-radius:4px;text-decoration:none;font-weight:700;font-size:14px">Book Strategy Call</a>
            </div>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Intake webhook error:', err)
    return NextResponse.json({ error: 'Could not send' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', service: 'djs-intake-webhook' })
}
