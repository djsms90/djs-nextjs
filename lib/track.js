// lib/track.js: Meta Pixel events, used to build ad audiences.
// The pixel only exists after <ConsentManager /> loads it, so nothing is sent for
// visitors who haven't accepted (where that is required) or who opted out.
// Never pass names, emails, phone numbers or quiz answers here.

const STANDARD = new Set(['Lead'])

export function trackMeta(event) {
  // __djsTrackingOff is checked because a revoked pixel would hold events and
  // send them later if the visitor turned tracking back on.
  if (typeof window === 'undefined' || !window.fbq || window.__djsTrackingOff) return
  window.fbq(STANDARD.has(event) ? 'track' : 'trackCustom', event)
}

const PLAYBOOK_FORM = '2ijaRSaieQMaSfVEKZ7_78A'

/** The event for a link click, or null. Both destinations are on HubSpot, so these count clicks, not completions. */
export function eventForLink(href) {
  if (href.startsWith('https://meetings-na2.hubspot.com/')) return 'BookCallClick'
  if (href.includes(PLAYBOOK_FORM)) return 'PlaybookClick'
  return null
}
