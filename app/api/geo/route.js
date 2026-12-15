import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// EEA (EU 27 + Iceland, Liechtenstein, Norway) + UK + Switzerland.
// Visitors from these countries get opt-in consent (GDPR / UK GDPR / FADP).
const OPT_IN_COUNTRIES = new Set([
  'AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU',
  'MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH',
])

// California visitors are asked first too. State law only requires an opt-out,
// but tracking before consent is what website wiretapping claims there target.
const OPT_IN_US_REGIONS = new Set(['CA'])

export function GET(request) {
  // Vercel's geolocation header (https://vercel.com/docs/headers/request-headers).
  // Vercel does not guarantee it is present, so an unknown country is treated
  // the strict way: ask for consent before loading any tracking.
  const country = request.headers.get('x-vercel-ip-country') || null
  const region = request.headers.get('x-vercel-ip-country-region') || null
  // A US visitor whose state is unknown might be in California, so ask first.
  const optIn = !country || OPT_IN_COUNTRIES.has(country) ||
    (country === 'US' && (!region || OPT_IN_US_REGIONS.has(region)))
  return NextResponse.json(
    { country, optIn },
    { headers: { 'Cache-Control': 'private, no-store' } }
  )
}
