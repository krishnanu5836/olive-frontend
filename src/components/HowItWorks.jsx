import React from 'react'
import useReveal from '../hooks/useReveal'
import './HowItWorks.css'

const steps = [
  {
    title: 'Scan & Detect',
    desc: "When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.",
    visual: (
      <div className="scan-scene">
        <div className="scan-frame">🥑<div className="scan-line"/></div>
      </div>
    )
  },
  {
    title: 'Data Analysis & Validation',
    desc: "After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.",
    visual: (
      <div className="analysis-scene">
        <div className="analysis-items">
          {['🥬','🥗','🫙'].map(e => <div key={e} className="analysis-item">{e}</div>)}
        </div>
        <div className="safe-badge">✅ Safe to consume</div>
      </div>
    )
  },
  {
    title: 'Actionable Insights & Recommendations',
    desc: "Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health & nutrition.",
    visual: (
      <div className="insights-scene">
        <div className="insights-items">
          {['🌿','🍪','🥜'].map((e,i) => <div key={e} className="insights-item" style={{zIndex: i===1?2:1, transform: i===1?'scale(1.1)':'scale(0.9)', marginLeft: i>0?'-12px':'0'}}>{e}</div>)}
        </div>
        <div className="insights-label">Stuffed Peppers with Rice</div>
      </div>
    )
  },
]

export default function HowItWorks() {
  const [ref, visible] = useReveal()
  return (
    <section ref={ref} className={`hiw reveal ${visible ? 'visible' : ''}`}>
      <div className="hiw-head">
        <h2>How the Olive Food<br/>Scanner App Works</h2>
        <span className="avo-emoji">🥑</span>
      </div>
      <div className="hiw-cards">
        {steps.map(s => (
          <div key={s.title} className="hiw-card">
            <h3>{s.title}</h3>
            <div className="hiw-visual">{s.visual}</div>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
