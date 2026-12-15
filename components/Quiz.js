'use client'
import { useEffect, useRef, useState } from 'react'
import { trackMeta } from '../lib/track'

const BOOKING_URL = 'https://meetings-na2.hubspot.com/sweis'

const questions = [
  {
    step: 1,
    q: 'How consistent is your brand across all platforms — website, LinkedIn, Instagram, Google?',
    opts: [
      { label: 'Fully consistent — same look, voice, and message everywhere', val: 5 },
      { label: 'Somewhat consistent — a few gaps but mostly aligned', val: 3 },
      { label: 'Inconsistent — every platform looks and sounds different', val: 1 },
      { label: "I haven't thought about this", val: 0 },
    ],
  },
  {
    step: 2,
    q: 'When someone searches for what you do in your city, where do you show up?',
    opts: [
      { label: 'Top 3 on Google — I show up consistently', val: 5 },
      { label: 'Page 1, but not top 3', val: 3 },
      { label: 'Page 2 or further back', val: 1 },
      { label: "I don't know where I rank", val: 0 },
    ],
  },
  {
    step: 3,
    q: 'How are you currently generating new leads?',
    opts: [
      { label: 'Multiple channels — paid ads, organic, referrals, and content all working together', val: 5 },
      { label: 'Mostly referrals — I depend on word of mouth', val: 3 },
      { label: 'Occasionally running ads but no consistent system', val: 1 },
      { label: "I'm not generating leads consistently", val: 0 },
    ],
  },
  {
    step: 4,
    q: 'What happens after someone expresses interest in your services?',
    opts: [
      { label: 'Automated follow-up sequence — emails, nurture content, and booking flow running 24/7', val: 5 },
      { label: 'I follow up manually when I remember', val: 3 },
      { label: 'I follow up sometimes, it\'s inconsistent', val: 1 },
      { label: 'Nothing formal — they either convert or they don\'t', val: 0 },
    ],
  },
  {
    step: 5,
    q: 'Do you know your cost per lead and which marketing channels are generating the best ROI?',
    opts: [
      { label: 'Yes — I track everything and review performance monthly', val: 5 },
      { label: 'I have some data but don\'t review it consistently', val: 3 },
      { label: 'I have analytics set up but rarely look at them', val: 1 },
      { label: 'No tracking in place', val: 0 },
    ],
  },
]

function getResult(score) {
  if (score >= 80) return { tier: 'You Are Scaling', msg: 'Your marketing foundation is strong. The opportunity now is optimization and acceleration — tightening the system, improving conversion rates, and compounding what is already working. A strategy call will identify the highest-leverage moves.', color: '#0467b1' }
  if (score >= 55) return { tier: 'Building Momentum', msg: 'You have solid pieces in place, but there are clear gaps in your system — likely in consistency, automation, or tracking. A strategy call will pinpoint exactly where the leaks are and what to fix first for the fastest impact.', color: '#f7e400' }
  if (score >= 30) return { tier: 'Needs a System', msg: 'Your marketing is running on effort, not a system. Results are inconsistent, follow-up is manual, and growth depends on how much time you have. A well-built system changes this faster than most people expect.', color: '#c20000' }
  return { tier: 'Time to Build', msg: 'Your marketing does not have a foundation yet — and that is okay. Every strong system starts somewhere. A strategy call will show you the fastest path from where you are now to consistent, predictable leads.', color: '#c20000' }
}

export default function Quiz({ onClose }) {
  const [step, setStep] = useState(1)        // 1–5 = questions, 6 = results
  const [selected, setSelected] = useState({}) // { stepNum: val }
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const dialogRef = useRef(null)
  const headingRef = useRef(null)

  const totalRaw = Object.values(selected).reduce((a, b) => a + b, 0)
  const score = Math.round((totalRaw / 25) * 100)
  const progress = step > 5 ? 100 : ((step - 1) / 5) * 100
  const { tier, msg, color } = getResult(score)

  // showModal() keeps keyboard focus inside the quiz, closes it on Escape, and
  // returns focus to the page afterwards.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    return () => dialog.close()
  }, [])

  // Each step replaces the last one, so move focus to the new question or score.
  const goTo = (next) => {
    setStep(next)
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!name.trim() || !emailOk) {
      setError('Please enter your name and a valid email.')
      return
    }
    if (!consent) {
      setError('Please check the box so we can contact you about your results.')
      return
    }
    setError('')
    setStatus('sending')
    let ok = false
    try {
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          score,
          tier,
          answers: questions.map(q => ({
            question: q.q,
            answer: q.opts.find(o => o.val === selected[q.step])?.label ?? 'Not answered',
          })),
        }),
      })
      ok = res.ok
    } catch {
      // Network failure: ok stays false and the visitor is told below.
    }
    if (!ok) { setStatus('failed'); return }
    setStatus('sent')
    trackMeta('Lead')
    window.open(BOOKING_URL, '_blank', 'noopener')
  }

  return (
    <dialog
      ref={dialogRef}
      className="quiz-overlay visible"
      aria-labelledby="quiz-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="quiz-box">
        <button type="button" className="quiz-close" onClick={onClose} aria-label="Close marketing quiz">✕</button>
        <div className="quiz-header">
          <p className="q-eyebrow">Free Marketing Audit</p>
          <h2 id="quiz-title">What&apos;s Your Marketing Score?</h2>
          <p>5 questions. 60 seconds. See how your marketing stacks up.</p>
        </div>
        <div className="quiz-progress" aria-hidden="true">
          <div className="quiz-progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="quiz-body">

          {/* QUESTIONS */}
          {step <= 5 && (
            <div className="quiz-step active">
              <p className="quiz-q-num">Question {step} of 5</p>
              <fieldset key={step} className="quiz-fieldset">
                <legend ref={headingRef} tabIndex={-1} className="quiz-q-text">{questions[step - 1].q}</legend>
                <div className="quiz-options">
                  {questions[step - 1].opts.map((opt) => (
                    <label key={opt.val} className={`quiz-option${selected[step] === opt.val ? ' selected' : ''}`}>
                      <input
                        type="radio"
                        className="quiz-radio"
                        name={`quiz-q${step}`}
                        value={opt.val}
                        checked={selected[step] === opt.val}
                        onChange={() => setSelected({ ...selected, [step]: opt.val })}
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="quiz-nav">
                {step === 1
                  ? <button type="button" className="quiz-btn-skip" onClick={onClose}>Skip for now</button>
                  : <button type="button" className="quiz-btn-skip" onClick={() => goTo(step - 1)}>← Back</button>
                }
                <button
                  type="button"
                  className="quiz-btn"
                  disabled={selected[step] === undefined}
                  onClick={() => goTo(step + 1)}
                >
                  {step === 5 ? 'See My Score →' : 'Next →'}
                </button>
              </div>
            </div>
          )}

          {/* RESULTS */}
          {step === 6 && (
            <div className="quiz-result active">
              <div className="score-circle" style={{ borderColor: color }}>
                <span className="score-num">{score}</span>
                <span className="score-label">/ 100</span>
              </div>
              <h3 ref={headingRef} tabIndex={-1} className="score-tier">{tier}</h3>
              <p className="score-message">{msg}</p>

              {(status === 'idle' || status === 'sending') && (
                <form className="quiz-form" onSubmit={handleSubmit} noValidate>
                  <label className="quiz-field">
                    <span>Your name</span>
                    <input type="text" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} />
                  </label>
                  <label className="quiz-field">
                    <span>Your email</span>
                    <input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
                  </label>
                  <label className="quiz-field">
                    <span>Phone number (optional)</span>
                    <input type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} />
                  </label>
                  <div className="quiz-consent">
                    <input id="quiz-consent" type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} />
                    <p>
                      <label htmlFor="quiz-consent">I agree to be contacted by DJS Marketing Services about my quiz results and marketing services.</label>{' '}
                      We handle your information as described in our{' '}
                      <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
                    </p>
                  </div>
                  <p className="quiz-error" role="alert">{error}</p>
                  <button type="submit" className="quiz-cta-btn" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : 'Claim Your Free Strategy Call'}
                  </button>
                </form>
              )}

              {status === 'sent' && (
                <div role="status">
                  <p className="score-message">Thanks, we got your results. The booking page should have opened in a new tab.</p>
                  <a className="quiz-cta-btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Open the Booking Page →</a>
                </div>
              )}

              {status === 'failed' && (
                <div role="alert">
                  <p className="score-message">Sorry, we couldn&apos;t send your results. You can still book your call directly, or email <a href="mailto:marketing@djs90.com">marketing@djs90.com</a>.</p>
                  <a className="quiz-cta-btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Your Free Strategy Call →</a>
                </div>
              )}

              <button type="button" className="quiz-dismiss" onClick={onClose}>
                I&apos;ll explore on my own for now
              </button>
            </div>
          )}

        </div>
      </div>
    </dialog>
  )
}
