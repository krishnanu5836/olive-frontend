import React from 'react'
import useReveal from '../hooks/useReveal'
import './Features.css'

const CheckIcon = () => (
  <span className="chk">
    <svg viewBox="0 0 10 10" fill="none"><path d="M2 5.5l2.3 2.3L8 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </span>
)

const blocks = [
  {
    heading: 'Achieve Nutritional Clarity',
    bullets: [
      'Olive breaks down every ingredient into clear, actionable information.',
      'Olive scores products out of 100 based on additives, seed oils, processing level, and detected toxins.',
      'Our ranking system is designed by registered holistic health experts, ensuring your family makes informed decisions.',
    ],
    visual: (
      <div className="feat-visual green-bg">
        <div className="stack-imgs">
          {['🫙','🍓','🥛'].map((e,i) => (
            <div key={e} className="stack-img" style={{zIndex: i===1?2:1, transform: i===1?'scale(1.08)':'scale(0.92)', marginLeft: i>0?'-16px':'0'}}>{e}</div>
          ))}
        </div>
        <div className="mini-card">
          <div className="mini-icon">🍦</div>
          <div>
            <div className="mini-name">Straus Ice Cream</div>
            <div className="mini-score"><strong>13/100</strong> Excellent</div>
          </div>
        </div>
        <div className="pos-neg">
          <div className="pos">✅ Positives</div>
          <div className="neg">❌ Negatives</div>
        </div>
      </div>
    ),
    reverse: false,
  },
  {
    heading: 'Identify Harmful Ingredients Instantly',
    bullets: [
      'Instantly flags dangerous additives, seed oils, and hidden sugars lurking in everyday products.',
      'Considers how harmful ingredients accumulate over time, especially for children still developing.',
      'Gives busy parents the confidence to make safer food choices every time.',
    ],
    visual: (
      <div className="feat-visual pink-bg">
        <div className="harmful-card">
          <div style={{fontSize:'44px',marginBottom:'10px'}}>⚠️</div>
          <div className="harmful-title">Harmful Ingredient Detected</div>
          <div className="harmful-badge">🚫 Potassium Bromate</div>
          <div className="harmful-sub">Linked to thyroid and kidney toxicity</div>
        </div>
      </div>
    ),
    reverse: true,
  },
  {
    heading: 'Real Health Outcomes for Your Family',
    bullets: [
      "Empowers parents to feel more in control of their family's health.",
      'Delivers personalized suggestions for healthier food choices.',
      'Promotes long-term well-being through informed, balanced decisions.',
    ],
    visual: (
      <div className="feat-visual yellow-bg">
        <div style={{fontSize:'110px',lineHeight:'1',filter:'drop-shadow(0 8px 24px rgba(0,0,0,.12))'}}>🥑</div>
      </div>
    ),
    reverse: false,
  },
]

export default function Features() {
  const [ref, visible] = useReveal()
  return (
    <section ref={ref} className={`features reveal ${visible ? 'visible' : ''}`}>
      {blocks.map(b => (
        <div key={b.heading} className={`feat-block ${b.reverse ? 'reverse' : ''}`}>
          <div className="feat-left">
            <h2>{b.heading}</h2>
            <ul className="feat-bullets">
              {b.bullets.map(bullet => (
                <li key={bullet}><CheckIcon />{bullet}</li>
              ))}
            </ul>
          </div>
          {b.visual}
        </div>
      ))}
    </section>
  )
}
