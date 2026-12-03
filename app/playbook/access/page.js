'use client'

import { useState, useCallback } from 'react'
import SiteNav from '../../../components/SiteNav'
import SiteFooter from '../../../components/SiteFooter'

function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="pba-link">
      {children}
    </a>
  )
}

const pillars = [
  {
    num: '01',
    title: 'Branding',
    intro: 'Your brand is your reputation at scale. It is what people say about you when you are not in the room, and what they find when they search your name. This pillar makes sure every touchpoint says the same thing: you are the expert.',
    steps: [
      {
        title: 'Positioning Audit',
        desc: <>Audit how your brand currently appears across every platform. Start by searching your name on <ExtLink href="https://www.google.com">Google</ExtLink>, then check your <ExtLink href="https://business.google.com">Google Business Profile</ExtLink> and <ExtLink href="https://www.linkedin.com">LinkedIn</ExtLink>. Most professionals are surprised by how much inconsistency exists: different bios, varying visuals, mismatched messaging.</>,
        note: null,
      },
      {
        title: 'Expert Positioning',
        desc: 'Define your niche, your ideal client, and the specific problem you solve better than anyone else. Generic positioning attracts generic leads. Expert positioning attracts clients who already trust you before the first call.',
        note: null,
      },
      {
        title: 'Visual and Messaging Standardization',
        desc: <>Lock in your colors, fonts, tone of voice, and core messaging across every platform. Use a tool like <ExtLink href="https://coolors.co">Coolors</ExtLink> to define your palette and <ExtLink href="https://www.canva.com">Canva Brand Kit</ExtLink> to keep everything consistent. Consistency builds recognition. Recognition builds trust. Trust builds revenue.</>,
        note: 'We build templates your team can execute without coming back to you for approval on every post. That is leverage.',
      },
      {
        title: 'Authority Content System',
        desc: 'Publish content that demonstrates expertise, not just activity. Case studies, educational posts, data-driven insights, and thought leadership that positions you as the go-to professional in your space.',
        note: null,
      },
      {
        title: 'AI Visibility Check',
        desc: <>Your brand is not just what Google shows. It is what AI tells people. Search your name and business in <ExtLink href="https://chatgpt.com">ChatGPT</ExtLink>, <ExtLink href="https://www.perplexity.ai">Perplexity</ExtLink>, and <ExtLink href="https://gemini.google.com">Google Gemini</ExtLink>. If you do not show up, AI search engines have no data to reference about you. Consistent, structured content across your website and profiles is how you get cited.</>,
        note: null,
      },
      {
        title: '30-60-90 Day Visibility Plan',
        desc: 'When your content becomes consistent and keyword-optimized across platforms, domain authority and search performance improve within weeks. Clients see measurable results in the first 90 days.',
        note: null,
      },
    ],
    wins: [
      <>Google yourself right now. Are the top results consistent with how you want to be perceived? Check your <ExtLink href="https://business.google.com">Google Business Profile</ExtLink> too.</>,
      'Check your bio on every platform. Do they all say the same core message?',
      'Look at your last 10 posts. Does someone new immediately know what you do and who you serve?',
      <>Search your name in <ExtLink href="https://chatgpt.com">ChatGPT</ExtLink> and <ExtLink href="https://www.perplexity.ai">Perplexity</ExtLink>. Do you show up? If not, your AI visibility needs work.</>,
      'Pick one story or lesson and publish it consistently this week across every platform.',
    ],
  },
  {
    num: '02',
    title: 'Optimization',
    intro: 'Traffic without conversion is wasted money. Optimization means your website, your SEO, your AI search visibility, and your user experience are all engineered to turn visitors into leads and leads into clients.',
    steps: [
      {
        title: 'Website Performance Audit',
        desc: <>Before scaling traffic, fix the foundation. Run your site through <ExtLink href="https://pagespeed.web.dev">Google PageSpeed Insights</ExtLink> to check speed, and test mobile experience with <ExtLink href="https://developer.chrome.com/docs/lighthouse/overview">Google Lighthouse</ExtLink>. Page speed, mobile responsiveness, navigation clarity, broken links. All of it signals unreliability to search engines and prospects.</>,
        note: null,
      },
      {
        title: 'SEO Built to Convert',
        desc: <>We build SEO around buyer intent, the exact searches people make when they are ready to hire someone. Use <ExtLink href="https://search.google.com/search-console">Google Search Console</ExtLink> to see what queries bring traffic, and tools like <ExtLink href="https://ahrefs.com/free-seo-tools">Ahrefs Free Tools</ExtLink> or <ExtLink href="https://www.semrush.com">SEMrush</ExtLink> to research keywords with buying intent. Not vanity keywords. Not traffic for traffic&apos;s sake.</>,
        note: null,
      },
      {
        title: 'AEO: Answer Engine Optimization',
        desc: <>AI search engines like <ExtLink href="https://chatgpt.com">ChatGPT</ExtLink>, <ExtLink href="https://www.perplexity.ai">Perplexity</ExtLink>, and <ExtLink href="https://gemini.google.com">Google Gemini</ExtLink> pull answers from structured, authoritative content. AEO is about making sure YOUR business gets cited when someone asks an AI &quot;who is the best [your service] in [your city]?&quot; This means FAQ sections with clear answers, structured data markup, and content that directly answers the questions your ideal clients ask.</>,
        note: 'Traditional SEO gets you found on Google. AEO gets you cited by AI. The businesses that do both dominate their market. We build content strategies that cover both channels.',
      },
      {
        title: 'GEO: Generative Engine Optimization',
        desc: <>GEO takes AEO further. While AEO focuses on getting cited, GEO is about shaping HOW AI presents your business. This means publishing authoritative, well-structured content with statistics, credentials, and clear expertise signals. When <ExtLink href="https://www.google.com/search?q=google+ai+overviews">Google AI Overviews</ExtLink> summarize results, your content should be what they reference. Focus on E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness), the same signals Google and AI models use to decide who to cite.</>,
        note: 'AI is not replacing search. It is adding a layer on top. The professionals who invest in GEO now will have a compounding advantage as AI search adoption accelerates. We help clients structure their content for both traditional and AI-powered discovery.',
      },
      {
        title: 'Conversion Path Optimization',
        desc: 'Every page should have one clear next step. Audit your site for dead ends, confusing navigation, and pages that inform but never convert.',
        note: 'We design the path, not just the page. Every element has one job: move the visitor forward or get out of the way.',
      },
      {
        title: 'Behavior Tracking and UX Analysis',
        desc: <>Heatmaps, session recordings, scroll tracking, and funnel drop-off analysis. Tools like <ExtLink href="https://clarity.microsoft.com">Microsoft Clarity</ExtLink> (free) and <ExtLink href="https://www.hotjar.com">Hotjar</ExtLink> show you exactly how visitors move through your site. Make decisions based on data, not assumptions.</>,
        note: null,
      },
      {
        title: 'Continuous Testing and Compounding Results',
        desc: 'Optimization is not a one-time project. Weekly performance reviews, A/B testing, and iterative improvements based on real data. That is how small gains compound into serious revenue.',
        note: 'Every week, the system gets sharper. Not a one-time setup. A machine that keeps improving until revenue climbs.',
      },
    ],
    wins: [
      <>Run your site through <ExtLink href="https://pagespeed.web.dev">Google PageSpeed Insights</ExtLink>. Fix anything in the red.</>,
      <>Pull up your site on your phone, or use <ExtLink href="https://developer.chrome.com/docs/lighthouse/overview">Google Lighthouse</ExtLink>. If anything looks off, your visitors see the same thing.</>,
      <>Search your business type + city in <ExtLink href="https://chatgpt.com">ChatGPT</ExtLink> and <ExtLink href="https://www.perplexity.ai">Perplexity</ExtLink>. If you are not mentioned, you need AEO.</>,
      'Add one clear CTA above the fold on your homepage. Cut your contact form to 3 fields max.',
      <>Install <ExtLink href="https://clarity.microsoft.com">Microsoft Clarity</ExtLink> (free) on your site today. Within a week you will see exactly where visitors drop off.</>,
    ],
  },
  {
    num: '03',
    title: 'Outreach',
    intro: 'Visibility without strategy is noise. Outreach means reaching the right people, on the right platforms, with the right message, and doing it consistently enough that your pipeline never dries up.',
    steps: [
      {
        title: 'Audience Intelligence',
        desc: 'Know exactly who your ideal client is before spending a dollar. Not just demographically, but psychographically. What do they search for? What problems keep them up at night? Where do they spend time online?',
        note: 'We do not assume we know your audience. We research it. That research drives every targeting decision in your campaigns.',
      },
      {
        title: 'Strategic Partnerships and Organic Referral Systems',
        desc: 'Build relationships with adjacent professionals who serve the same clients you do. A mortgage broker and a real estate agent. An estate planner and an elder law attorney. These partnerships generate warm referrals that convert at multiples of cold traffic.',
        note: null,
      },
      {
        title: 'Precision-Targeted Paid Campaigns',
        desc: <>When the audience is warm and the targeting is precise, paid campaigns perform. We run campaigns across <ExtLink href="https://business.facebook.com/adsmanager">Meta Ads</ExtLink>, <ExtLink href="https://ads.google.com">Google Ads</ExtLink>, <ExtLink href="https://www.linkedin.com/campaignmanager">LinkedIn Campaign Manager</ExtLink>, and <ExtLink href="https://ads.tiktok.com">TikTok Ads</ExtLink>, always with clear objectives, defined audiences, and performance tracking from day one.</>,
        note: 'We do not measure success by impressions or clicks. We measure by qualified leads and cost-per-acquisition.',
      },
      {
        title: 'Webinars and High-Value Lead Magnets',
        desc: 'A warmed-up prospect who has consumed your content, attended your webinar, or downloaded your guide is exponentially more likely to convert than someone who has never encountered your brand.',
        note: 'The BOOST365 Playbook itself is a lead magnet. A tool valuable enough that professionals download it willingly, entering an ecosystem where they learn more and eventually engage.',
      },
      {
        title: 'Social Media Strategy and Execution',
        desc: 'The right platform, the right format, the right cadence, and a consistent message that builds over time. We manage the execution so you can focus on your work.',
        note: 'We manage social media for clients across real estate, mortgage, and professional services, with content that builds authority, not just engagement metrics.',
      },
    ],
    wins: [
      'Message 10 past clients this week asking for a referral or testimonial.',
      'Identify one strategic partner in an adjacent niche and reach out this week.',
      'Post one piece of genuinely useful educational content on your best platform.',
      <>Launch a simple retargeting campaign on <ExtLink href="https://business.facebook.com/adsmanager">Meta Ads Manager</ExtLink> targeting website visitors from the last 30 days.</>,
      'Create a simple lead magnet (a checklist, guide, or template) and offer it for an email.',
    ],
  },
  {
    num: '04',
    title: 'Sales Funnels',
    intro: 'Your funnel should filter leads, not lose them. Most professionals are doing all the work themselves and wondering why conversion rates are low. The answer is not working harder. It is building a system that moves prospects from curious to committed without you touching every step.',
    steps: [
      {
        title: 'Funnel Architecture',
        desc: 'Map the full journey from first touch to closed client before building anything. Where do leads come from? What do they need to know before they book? What objections do they have? The answers shape the entire funnel.',
        note: 'We map the journey first, identify where leads are falling out, and build the funnel to address those specific gaps.',
      },
      {
        title: 'High-Converting Landing Pages',
        desc: 'A landing page has one job: move the visitor to the next step. One action. One offer. One conversion goal. Most professionals\' landing pages try to do too much and end up doing nothing.',
        note: 'Every landing page we build is designed to qualify and convert, not just inform. We test until conversion rates reach and exceed industry benchmarks.',
      },
      {
        title: 'Automated Email Sequences',
        desc: 'A prospect downloads your lead magnet at 11pm and your follow-up sequence starts immediately, without you lifting a finger. That is what automation does. The money is in the follow-up.',
        note: null,
      },
      {
        title: 'Interactive Lead Qualification and Content Consumption',
        desc: 'Assessments, qualification quizzes, and strategic content consumption keep prospects in the funnel longer and arrive at consultations better prepared. A prospect who has completed a marketing score quiz and consumed three articles knows more about your process than 90% of cold leads.',
        note: null,
      },
      {
        title: 'Automation and Delegation Framework',
        desc: 'Stop being the bottleneck. Everything before the closing conversation can and should be systematized. We help clients identify what to delegate, what to automate, and where to stay personally involved.',
        note: 'The clients who scale fastest are the ones who stop being the bottleneck. We help you build the system so the system runs and you run the business.',
      },
    ],
    wins: [
      <>Set up a 3-email welcome sequence using <ExtLink href="https://www.hubspot.com/products/marketing/email">HubSpot Email</ExtLink> or <ExtLink href="https://mailchimp.com">Mailchimp</ExtLink>. Even a simple one beats silence.</>,
      'Audit your landing page. Does it have one clear CTA or multiple? Remove everything that is not that one action.',
      <>Set up <ExtLink href="https://www.hubspot.com/products/sales/schedule-meeting">calendar booking automation</ExtLink>. Stop scheduling manually.</>,
      'Create one piece of gated content valuable enough to exchange for an email address.',
      'Identify the step where the most leads fall out of your process. That is the first funnel problem to fix.',
    ],
  },
  {
    num: '05',
    title: 'Tracking',
    intro: 'What gets measured gets managed. What gets managed gets results. Data is only valuable if you use it to make decisions. Consistency in your data tells you everything. So does the lack of it.',
    steps: [
      {
        title: 'Baseline Measurement',
        desc: <>Before optimizing anything, establish baselines. Open <ExtLink href="https://analytics.google.com">Google Analytics</ExtLink> and <ExtLink href="https://search.google.com/search-console">Google Search Console</ExtLink>. Where is traffic coming from? What is the current conversion rate? Which content is performing? Without baselines, you have no way to know if improvements are real.</>,
        note: 'We start every engagement with a baseline audit so every optimization has a measurable starting point. No guessing what is working. We document it.',
      },
      {
        title: 'Platform Performance Analysis',
        desc: <>Sometimes the data reveals surprising truths. A platform you are investing in heavily is generating almost no leads. A platform you barely use is responsible for the majority of your inbound traffic. Use <ExtLink href="https://analytics.google.com">Google Analytics</ExtLink> channel reports and your ad platform dashboards to surface these patterns.</>,
        note: 'Data narrows your focus. Instead of trying to be everywhere, tracking tells you where to double down and where to stop spending.',
      },
      {
        title: 'Conversion Tracking',
        desc: 'At which step are prospects dropping off? Which email subject line performs best? Which landing page variant converts higher? Funnel-level tracking answers these questions, not just the final conversion number.',
        note: 'We track the full funnel, not just the bottom. That is how we find the leaks and fix them before they cost you another month of lost conversions.',
      },
      {
        title: 'ROI Reporting',
        desc: 'Marketing is only effective if it generates a measurable return. You should be able to look at your marketing spend at any point and know exactly what it is generating. Every report shows what moved and what we are doing about it.',
        note: 'No more guessing if marketing is working. Every report we deliver shows what moved, what did not, and what we are doing about it next month.',
      },
      {
        title: 'Continuous Optimization Loop',
        desc: 'Measure, analyze, decide, implement, measure again. This is what separates businesses that plateau from ones that compound. Data without action is decoration. Action informed by data is the engine of consistent growth.',
        note: 'Best practices and industry knowledge provide the starting point. Your own data provides the direction. The combination, applied consistently, is how marketing compounds over time.',
      },
    ],
    wins: [
      <>Open <ExtLink href="https://analytics.google.com">Google Analytics</ExtLink> right now. What is your top traffic source? Is it what you expected?</>,
      'Find your best-performing social post in the last 90 days. What made it work? Do more of that.',
      'Calculate your current cost per lead. If you do not know it, that is the first problem to fix.',
      <>Set up UTM parameters using <ExtLink href="https://ga-dev-tools.google/ga4/campaign-url-builder/">Google&apos;s Campaign URL Builder</ExtLink> on your next campaign so you know exactly where leads come from.</>,
      'Pick one metric to review weekly for the next month. Consistency in measurement changes how you make decisions.',
    ],
  },
]

function PillarPanel({ pillar, index, total, onNavigate }) {
  return (
    <div>
      {/* Pillar Intro */}
      <div className="pba-pillar-intro">
        <h2>Pillar {pillar.num}, {pillar.title}</h2>
        <p>{pillar.intro}</p>
      </div>

      {/* Steps */}
      <div className="pba-steps">
        {pillar.steps.map((step, si) => (
          <div key={si} className="pba-step">
            <div className="pba-step-header">
              <div className="pba-step-badge">{si + 1}</div>
              <h3>{step.title}</h3>
            </div>
            <p>{step.desc}</p>
            {step.note && (
              <div className="pba-note">
                <div className="pba-note-label">DJSMS Approach</div>
                <p>{step.note}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Wins */}
      <div className="pba-wins">
        <h4>5 Quick Wins This Week</h4>
        <p className="pba-wins-sub">{pillar.title} actions you can take right now</p>
        <ul>
          {pillar.wins.map((win, wi) => (
            <li key={wi}>
              <span className="pba-win-num">{wi + 1}</span>
              <span>{win}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Final CTA on last pillar */}
      {index === total - 1 && (
        <div className="pba-final-cta">
          <h3>Ready to Build Your Marketing System?</h3>
          <p>You have the playbook. Now let us build the system together. Book a free strategy call and we will map out exactly where to start.</p>
          <a href="https://meetings-na2.hubspot.com/sweis" target="_blank" rel="noopener noreferrer">
            Claim Your Free Strategy Call
          </a>
        </div>
      )}

      {/* Navigation */}
      <div className="pba-nav-btns">
        <button
          className="pba-nav-btn pba-nav-ghost"
          disabled={index === 0}
          onClick={() => onNavigate(index - 1)}
        >
          {index > 0 ? '← Previous' : 'Previous'}
        </button>
        <span className="pba-nav-progress">Pillar {index + 1} of {total}</span>
        {index < total - 1 ? (
          <button className="pba-nav-btn" onClick={() => onNavigate(index + 1)}>
            Next: {pillars[index + 1].title} {'→'}
          </button>
        ) : (
          <a
            href="https://meetings-na2.hubspot.com/sweis"
            target="_blank"
            rel="noopener noreferrer"
            className="pba-nav-btn"
            style={{ textDecoration: 'none', textAlign: 'center' }}
          >
            Book a Call {'→'}
          </a>
        )}
      </div>
    </div>
  )
}

export default function PlaybookAccessPage() {
  const [activeTab, setActiveTab] = useState(0)

  const handleNavigate = useCallback((index) => {
    setActiveTab(index)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
  }, [])

  return (
    <>
      <SiteNav />

      <main>
        {/* Hero */}
        <section className="pba-hero">
          <div className="pba-hero-particles" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
          <div className="pba-hero-inner">
            <p className="pba-eyebrow">Your Free Download</p>
            <h1>The BOOST365© Playbook</h1>
            <p className="pba-hero-sub">
              The 5-pillar marketing system used by niche service professionals to build consistent leads and scalable revenue.
            </p>
            <div className="pba-hero-author">
              <div>
                <p className="pba-author-name">Danny Sweis</p>
                <p className="pba-author-role">Founder &amp; CEO, DJS Marketing Services</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Bar */}
        <div className="pba-tabbar" role="tablist" aria-label="Playbook pillars">
          {pillars.map((p, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={activeTab === i}
              aria-controls={`panel-${i}`}
              id={`tab-${i}`}
              className={`pba-tab${activeTab === i ? ' pba-tab-active' : ''}`}
              onClick={() => handleNavigate(i)}
            >
              <span className="pba-tab-num">{p.num}</span>
              {p.title}
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="pba-progress-track">
          <div
            className="pba-progress-fill"
            style={{ width: `${((activeTab + 1) / pillars.length) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="pba-body">
          {pillars.map((p, i) => (
            <div
              key={i}
              id={`panel-${i}`}
              role="tabpanel"
              aria-labelledby={`tab-${i}`}
              hidden={activeTab !== i}
            >
              {activeTab === i && (
                <PillarPanel
                  pillar={p}
                  index={i}
                  total={pillars.length}
                  onNavigate={handleNavigate}
                />
              )}
            </div>
          ))}
        </div>
      </main>

      <SiteFooter />

      <style jsx global>{`
        /* ===== PLAYBOOK ACCESS PAGE ===== */

        /* Hero */
        .pba-hero {
          background: linear-gradient(135deg, #0467b1 0%, #035a9e 40%, #024d8a 70%, #0467b1 100%);
          background-size: 400% 400%;
          animation: pbaGradient 8s ease infinite;
          padding: 150px 48px 48px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        @keyframes pbaGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .pba-hero-particles { position: absolute; inset: 0; pointer-events: none; }
        .pba-hero-particles span {
          position: absolute; border-radius: 50%; background: #f7e400; opacity: 0;
          animation: pbaFloat linear infinite;
        }
        .pba-hero-particles span:nth-child(1) { width:4px; height:4px; left:10%; animation-duration:14s; }
        .pba-hero-particles span:nth-child(2) { width:5px; height:5px; left:30%; animation-duration:18s; animation-delay:2s; }
        .pba-hero-particles span:nth-child(3) { width:3px; height:3px; left:55%; animation-duration:16s; animation-delay:4s; }
        .pba-hero-particles span:nth-child(4) { width:6px; height:6px; left:75%; animation-duration:20s; animation-delay:1s; }
        .pba-hero-particles span:nth-child(5) { width:3px; height:3px; left:90%; animation-duration:15s; animation-delay:3s; }
        @keyframes pbaFloat {
          0% { transform: translateY(110%); opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { transform: translateY(-20px); opacity: 0; }
        }
        .pba-hero-inner { position: relative; z-index: 1; }
        @media (prefers-reduced-motion: reduce) {
          .pba-hero { animation: none; }
          .pba-hero-particles span { animation: none; display: none; }
        }
        .pba-eyebrow {
          font-size: 11px; font-weight: 900; letter-spacing: 3px;
          text-transform: uppercase; color: #c20000; margin-bottom: 12px;
        }
        .pba-hero h1 {
          font-size: clamp(40px, 6vw, 72px); color: white;
          line-height: 1; margin-bottom: 12px; font-weight: 900;
        }
        .pba-hero-sub {
          font-size: 16px; color: rgba(255,255,255,0.8);
          max-width: 560px; margin: 0 auto 32px; line-height: 1.7;
        }
        .pba-hero-author { display: flex; align-items: center; justify-content: center; gap: 16px; }
        .pba-author-name { font-size: 14px; font-weight: 800; color: white; margin: 0; }
        .pba-author-role { font-size: 12px; color: rgba(255,255,255,0.7); margin: 0; }

        /* Tab Bar */
        .pba-tabbar {
          display: flex; justify-content: center; background: var(--blue);
          padding: 0 48px; overflow-x: auto; -webkit-overflow-scrolling: touch;
        }
        .pba-tab {
          background: none; border: none; cursor: pointer;
          font-family: inherit; font-size: 13px; font-weight: 800;
          letter-spacing: 1px; text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          padding: 16px 24px; border-bottom: 3px solid transparent;
          transition: color 0.2s, border-color 0.2s; white-space: nowrap;
        }
        .pba-tab:hover { color: white; }
        .pba-tab-active { color: var(--gold) !important; border-bottom-color: var(--gold) !important; }
        .pba-tab-num { display: block; font-size: 20px; font-weight: 900; line-height: 1; }

        /* Progress Bar */
        .pba-progress-track {
          height: 3px; background: rgba(0,0,0,0.1);
        }
        .pba-progress-fill {
          height: 100%; background: var(--gold);
          transition: width 0.4s ease;
        }

        /* Body */
        .pba-body {
          max-width: 900px; margin: 0 auto;
          padding: 56px 48px 80px; background: var(--white);
          min-height: 60vh;
        }

        /* Pillar Intro */
        .pba-pillar-intro {
          border-left: 5px solid var(--blue); padding-left: 24px; margin-bottom: 40px;
        }
        .pba-pillar-intro h2 {
          font-size: 36px; font-weight: 900; color: var(--text); margin-bottom: 8px;
        }
        .pba-pillar-intro p {
          font-size: 16px; color: var(--text-mid); line-height: 1.8;
        }

        /* Steps */
        .pba-steps { display: flex; flex-direction: column; gap: 24px; margin-bottom: 40px; }
        .pba-step {
          background: #f7f9fb; border: 1px solid #e0e8f0;
          border-left: 5px solid var(--blue); border-radius: 6px; padding: 24px;
        }
        .pba-step-header { display: flex; align-items: center; gap: 16px; margin-bottom: 10px; }
        .pba-step-badge {
          background: var(--blue); color: white; font-size: 14px; font-weight: 900;
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .pba-step h3 { font-size: 17px; font-weight: 800; color: var(--text); margin: 0; }
        .pba-step > p { font-size: 14px; color: var(--text-mid); line-height: 1.7; margin: 0; }

        /* Inline Links */
        .pba-link {
          color: var(--blue); font-weight: 700; text-decoration: underline;
          text-decoration-thickness: 1px; text-underline-offset: 2px;
          transition: color 0.2s, text-decoration-color 0.2s;
        }
        .pba-link:hover { color: #035a9e; text-decoration-thickness: 2px; }
        .pba-note .pba-link { color: var(--gold); }
        .pba-note .pba-link:hover { color: #ffe800; }
        .pba-wins .pba-link { font-weight: 700; }

        /* DJSMS Note */
        .pba-note {
          background: var(--blue); border-radius: 6px; padding: 16px 20px; margin-top: 12px;
        }
        .pba-note-label {
          font-size: 9px; font-weight: 900; letter-spacing: 2px;
          text-transform: uppercase; color: var(--gold); margin-bottom: 6px;
        }
        .pba-note p { font-size: 13px; color: rgba(255,255,255,0.9); margin: 0; line-height: 1.6; }

        /* Quick Wins */
        .pba-wins {
          background: #f7f9fb; border: 1px solid #e0e8f0;
          border-radius: 8px; padding: 28px; margin-top: 32px;
        }
        .pba-wins h4 { font-size: 22px; font-weight: 900; color: var(--text); margin: 0 0 4px; }
        .pba-wins-sub { font-size: 13px; color: #777; margin: 0 0 16px; }
        .pba-wins ul { list-style: none; padding: 0; margin: 0; }
        .pba-wins li {
          display: flex; gap: 14px; padding: 10px 0;
          border-bottom: 1px solid #e0e8f0; font-size: 14px; color: var(--text-mid); line-height: 1.5;
        }
        .pba-wins li:last-child { border-bottom: none; }
        .pba-win-num {
          background: var(--blue); color: white; font-size: 11px; font-weight: 900;
          width: 24px; height: 24px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px;
        }

        /* Final CTA */
        .pba-final-cta {
          background: var(--blue); border-radius: 8px;
          padding: 40px; text-align: center; margin-top: 48px;
        }
        .pba-final-cta h3 { font-size: 28px; font-weight: 900; color: white; margin: 0 0 12px; }
        .pba-final-cta > p { font-size: 15px; color: rgba(255,255,255,0.8); margin: 0 0 24px; line-height: 1.7; }
        .pba-final-cta a {
          display: inline-block; background: var(--gold); color: #c20000;
          font-size: 13px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase;
          padding: 14px 32px; border-radius: 4px; text-decoration: none;
          transition: background 0.2s;
        }
        .pba-final-cta a:hover { background: #ffe800; }

        /* Navigation Buttons */
        .pba-nav-btns {
          display: flex; justify-content: space-between; align-items: center;
          padding-top: 32px; margin-top: 32px; border-top: 1px solid #e0e8f0;
        }
        .pba-nav-btn {
          background: var(--blue); color: white; border: none; cursor: pointer;
          font-family: inherit; font-size: 13px; font-weight: 900;
          letter-spacing: 1px; text-transform: uppercase; padding: 12px 24px;
          border-radius: 4px; transition: background 0.2s;
        }
        .pba-nav-btn:hover { background: #035a9e; }
        .pba-nav-ghost {
          background: transparent; color: var(--blue); border: 2px solid var(--blue);
        }
        .pba-nav-ghost:hover { background: var(--blue); color: white; }
        .pba-nav-ghost:disabled { opacity: 0.3; cursor: not-allowed; }
        .pba-nav-ghost:disabled:hover { background: transparent; color: var(--blue); }
        .pba-nav-progress { font-size: 12px; color: #777; font-weight: 600; }

        /* ===== MOBILE ===== */
        @media (max-width: 768px) {
          .pba-hero { padding: calc(var(--nav-h) + 32px) 20px 40px; }
          .pba-hero h1 { font-size: 36px; }
          .pba-tabbar { padding: 0 8px; }
          .pba-tab { padding: 14px 12px; font-size: 11px; }
          .pba-tab-num { font-size: 16px; }
          .pba-body { padding: 40px 20px 60px; }
          .pba-pillar-intro h2 { font-size: 28px; }
          .pba-step { padding: 20px 16px; }
          .pba-nav-btns { flex-direction: column; gap: 12px; text-align: center; }
          .pba-nav-btn { width: 100%; padding: 14px 20px; }
          .pba-final-cta { padding: 28px 20px; }
          .pba-final-cta h3 { font-size: 24px; }
        }
      `}</style>
    </>
  )
}
