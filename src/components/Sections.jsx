import React from 'react'
import useReveal from '../hooks/useReveal'
import './Sections.css'

const AppleIcon = ({ color = 'white' }) => (
  <svg width="14" height="18" viewBox="0 0 15 19" fill="none">
    <path d="M12.2 9.8c-.02-2 1.62-2.95 1.69-3-.92-1.35-2.35-1.54-2.85-1.57-1.22-.13-2.38.72-3 .72-.6 0-1.57-.7-2.57-.68-1.33.02-2.55.77-3.23 1.96C.87 9.55 1.84 13.62 3.33 15.8c.75 1.1 1.65 2.33 2.83 2.28 1.14-.05 1.57-.73 2.96-.73s1.76.73 2.98.7c1.22-.02 2-1.12 2.74-2.22.76-1.11 1.17-2.33 1.19-2.39-.03-.01-2.02-.77-2.09-2.96zM10.63 3.81c.62-.74 1.03-1.79.91-2.83-.89.04-1.98.6-2.61 1.34-.58.65-1.07 1.7-.94 2.71.99.07 2.02-.51 2.64-1.22z" fill={color}/>
  </svg>
)

const rows = [
  ['Ingredient safety scoring', true, true, false],
  ['Holistic health expert backing', true, false, false],
  ['Seed oil detection', true, false, false],
  ['AI-powered Oliver insights', true, false, false],
  ['Family-focused recommendations', true, false, false],
  ['Healthier product alternatives', true, true, false],
]

export function Comparison() {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`vs-section reveal ${visible ? 'visible' : ''}`}>
      <h2>Olive Food Scanner App<br/>vs. The Rest</h2>
      <a href="#" className="btn-ios-dark"><AppleIcon /> Download for iOS</a>
      <div className="vs-icons">
        {[['🫒','Olive'],['🥕','Yuka'],['🔍','Open Food Facts']].map(([e,l]) => (
          <div key={l} className="vs-icon"><span>{e}</span><span className="vs-label">{l}</span></div>
        ))}
      </div>
      <table className="vs-table">
        <thead><tr><th>Feature</th><th>Olive</th><th>Yuka</th><th>Open Food Facts</th></tr></thead>
        <tbody>
          {rows.map(([feat,...vals]) => (
            <tr key={feat}>
              <td>{feat}</td>
              {vals.map((v,i) => <td key={i} className={v ? 'yes' : 'no'}>{v ? '✓' : '–'}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const testimonials = [
  { name: 'Lila M.', emoji: '👩', stars: 5, text: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly." },
  { name: 'James R.', emoji: '👨', stars: 5, text: "I was shocked to see how many harmful ingredients were in products I thought were healthy. Olive opened my eyes and changed how we shop completely." },
  { name: 'Sarah T.', emoji: '👩‍🦱', stars: 5, text: "The Oliver Says feature is incredible. It gives real explanations, not just a number. I finally understand what I'm feeding my kids." },
  { name: 'Marcus D.', emoji: '👨‍🍳', stars: 4, text: "As someone focused on clean eating, Olive fills a gap nothing else does. The seed oil detection alone is worth it for our whole family." },
]

export function Testimonials() {
  const [ref, visible] = useReveal()
  return (
    <section ref={ref} className={`testimonials reveal ${visible ? 'visible' : ''}`}>
      <h2>What Families Are Saying</h2>
      <div className="testi-grid">
        {testimonials.map(t => (
          <div key={t.name} className="testi-card">
            <div className="testi-header">
              <div className="testi-av">{t.emoji}</div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="stars">{'★'.repeat(t.stars)}{'☆'.repeat(5-t.stars)}</div>
              </div>
            </div>
            <p>"{t.text}"</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function CTABanner() {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`cta-banner reveal ${visible ? 'visible' : ''}`}>
      <div className="cta-overlay"/>
      <div className="cta-content">
        <h2>Keep your family<br/>safe with Olive</h2>
        <ul className="cta-checks">
          {['Effortless food scanning','Peace of mind for parents','Healthy product recommendations'].map(item => (
            <li key={item}><span className="chk-dot">✓</span>{item}</li>
          ))}
        </ul>
        <a href="#" className="btn-ios-white"><AppleIcon color="#2d4a1e" /> Download for iOS</a>
      </div>
    </div>
  )
}

const OliveFooterLogo = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
    <ellipse cx="18" cy="23" rx="10" ry="11" fill="#9acc52"/>
    <ellipse cx="14" cy="18.5" rx="3.5" ry="4.5" fill="#b8e060" opacity=".5"/>
    <path d="M18 13 Q20 8 25 6" stroke="#6a9a28" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <ellipse cx="25.5" cy="5.5" rx="4" ry="2.3" fill="#9acc52" transform="rotate(-20 25.5 5.5)"/>
    <circle cx="15.5" cy="22" r="1.4" fill="#2d4a1e"/>
    <circle cx="22" cy="22" r="1.4" fill="#2d4a1e"/>
    <path d="M15.5 26.5 Q18.5 28.8 22 26.5" stroke="#2d4a1e" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
  </svg>
)

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4 className="footer-heading">Explore More Olive Tools</h4>
          <ul className="footer-links">
            {['Explore Foods','Allergy Scanner App','Gluten Free Scanner','Dairy Free App','Food Ingredient Checker'].map(l => <li key={l}><a href="#">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="footer-heading">About</h4>
          <ul className="footer-links">
            {['Blog','Email us','Contact us'].map(l => <li key={l}><a href="#">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <a href="#" className="footer-logo-row">
            <OliveFooterLogo/>
            <span className="footer-logo-txt">live</span>
          </a>
          <p className="footer-tagline">Get the latest lab testing data sent directly to your inbox.</p>
          <div className="email-row">
            <input className="email-input" type="email" placeholder="Enter Email address"/>
            <button className="btn-sub">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-legal">
          {['Terms of Service','Privacy Policy','Refund Policy','Medical Consent','Sign in'].map(l => <a key={l} href="#">{l}</a>)}
        </div>
        <span className="footer-copy">© 2026 Olive Inc.</span>
      </div>
    </footer>
  )
}
