import React, { useState, useEffect } from 'react'
import './Hero.css'

const AppleIcon = () => (
  <svg width="15" height="19" viewBox="0 0 15 19" fill="none">
    <path d="M12.2 9.8c-.02-2 1.62-2.95 1.69-3-.92-1.35-2.35-1.54-2.85-1.57-1.22-.13-2.38.72-3 .72-.6 0-1.57-.7-2.57-.68-1.33.02-2.55.77-3.23 1.96C.87 9.55 1.84 13.62 3.33 15.8c.75 1.1 1.65 2.33 2.83 2.28 1.14-.05 1.57-.73 2.96-.73s1.76.73 2.98.7c1.22-.02 2-1.12 2.74-2.22.76-1.11 1.17-2.33 1.19-2.39-.03-.01-2.02-.77-2.09-2.96zM10.63 3.81c.62-.74 1.03-1.79.91-2.83-.89.04-1.98.6-2.61 1.34-.58.65-1.07 1.7-.94 2.71.99.07 2.02-.51 2.64-1.22z" fill="white"/>
  </svg>
)

const avatarColors = ['#c47a5a','#5a8a6a','#d4a070','#9a7ab8']

const products = [
  {
    bg: 'linear-gradient(155deg,#c8cfb8,#a8b098)',
    pkgColor: 'linear-gradient(160deg,#e8d8b0,#c8b080)',
    pkgLabel: 'FIG &\nOLIVE\nCRACKERS',
    emoji: '🍪',
    thumbBg: 'linear-gradient(135deg,#e8d8b0,#c8b880)',
    name: 'Fig and Olive Crackers, Fig and Olive',
    brand: 'Lesley Stowe',
    score: 46,
    scoreColor: '#d44a1a',
    label: 'Score',
    oliver: '"This product\'s low score mainly comes from the processed sugars, like honey and brown sugar, which can impact your family\'s health when consumed frequently, especially for kids who are still developing. Additionally, there are several additives that aren\'t ideal for your goal of avoiding processed foods."'
  },
  {
    bg: 'linear-gradient(155deg,#c0c8b0,#a0a890)',
    pkgColor: 'linear-gradient(160deg,#e0d0a0,#c0b070)',
    pkgLabel: 'LATE\nJULY\nSEA SALT',
    emoji: '🌽',
    thumbBg: 'linear-gradient(135deg,#e0d0a0,#c0b070)',
    name: 'Late July Snacks Thin and Crispy Organic Tortilla C…',
    brand: "Late July · Campbell's",
    score: 58,
    scoreColor: '#d48a1a',
    label: 'Low',
    oliver: '"This snack\'s score is primarily affected by the presence of organic sunflower oil and safflower oil, which are considered seed oils and can be less healthy for the family. While it does have some organic ingredients, the high level of seed oils suggests it\'s best to enjoy this treat only occasionally."'
  },
  {
    bg: 'linear-gradient(155deg,#d8c8b0,#b8a898)',
    pkgColor: 'linear-gradient(160deg,#e0c8a8,#c0a080)',
    pkgLabel: 'ORGANIC\nBAGELS\nPLAIN',
    emoji: '🥯',
    thumbBg: 'linear-gradient(135deg,#e8c898,#c8a870)',
    name: 'Organic Bagels',
    brand: "Killer Dave's",
    score: 43,
    scoreColor: '#d44a1a',
    label: 'Avoid',
    oliver: '"This bread\'s low score mainly comes from the use of organic expeller pressed canola oil, which is a type of seed oil that can be harmful, along with the presence of organic cane sugar, which is a processed sugar that doesn\'t align with your goal of minimizing processed foods for your family."'
  },
]

const flankItems = [
  { emoji: '🥣', bg: 'linear-gradient(135deg,#e8e0d0,#c8c0b0)', label: 'Granola Oats' },
  { emoji: '🥜', bg: 'linear-gradient(135deg,#f0e8d8,#d8d0c0)', label: 'Peanut Butter' },
  { emoji: '🥛', bg: 'linear-gradient(135deg,#e0ecd8,#c8d8c0)', label: 'Oat Milk' },
  { emoji: '🫙', bg: 'linear-gradient(135deg,#ece0d0,#d0c4b0)', label: 'Pasta Sauce' },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % products.length), 3500)
    return () => clearInterval(t)
  }, [])

  const p = products[current]

  return (
    <section className="hero">
      {/* Social proof */}
      <div className="social-proof" style={{animationDelay:'0.04s'}}>
        <div className="avatars">
          {avatarColors.map((c, i) => (
            <div key={i} className="av" style={{background:c}}>
              <svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill={c}/><circle cx="17" cy="13" r="6.5" fill={c} style={{filter:'brightness(0.75)'}}/><ellipse cx="17" cy="27" rx="11" ry="9" fill={c} style={{filter:'brightness(0.75)'}}/></svg>
            </div>
          ))}
          <div className="av av-plus">6k+</div>
        </div>
        <span className="trust-txt">Trusted by thousands of healthy families</span>
      </div>

      <h1 style={{animationDelay:'0.15s'}}>The Safest Way to<br/>Shop for Groceries</h1>

      <p className="sub" style={{animationDelay:'0.25s'}}>
        Use the Olive Food Scanner App to Instantly Eliminate<br/>
        Harmful Ingredients from Your Family's Diet and Get<br/>
        Expert-Backed Food Insights
      </p>

      <a href="#" className="btn-ios" style={{animationDelay:'0.34s'}}>
        <AppleIcon /> Download for iOS
      </a>

      {/* Phone Scene */}
      <div className="phone-scene" style={{animationDelay:'0.44s'}}>
        {/* Flanking cards */}
        <div className="flank fl-1"><div className="flank-top" style={{background:flankItems[0].bg}}>{flankItems[0].emoji}</div><div className="flank-btm"><p>{flankItems[0].label}</p></div></div>
        <div className="flank fl-2"><div className="flank-top" style={{background:flankItems[1].bg}}>{flankItems[1].emoji}</div><div className="flank-btm"><p>{flankItems[1].label}</p></div></div>
        <div className="flank fl-3"><div className="flank-top" style={{background:flankItems[2].bg}}>{flankItems[2].emoji}</div><div className="flank-btm"><p>{flankItems[2].label}</p></div></div>
        <div className="flank fl-4"><div className="flank-top" style={{background:flankItems[3].bg}}>{flankItems[3].emoji}</div><div className="flank-btm"><p>{flankItems[3].label}</p></div></div>

        {/* Phone shell */}
        <div className="phone">
          <div className="pill-notch"/>
          <div className="phone-inner">
            {/* Product image */}
            <div className="prod-img" style={{background: p.bg}}>
              <div className="pkg" style={{background: p.pkgColor}}>
                <span className="pkg-txt">{p.pkgLabel}</span>
              </div>
            </div>

            {/* Product card */}
            <div className="pcard">
              <div className="pcard-row">
                <div className="thumb" style={{background: p.thumbBg}}>{p.emoji}</div>
                <div className="pcard-info">
                  <h3>{p.name}</h3>
                  <span className="br">{p.brand}</span>
                </div>
              </div>
              <div className="score-row">
                <div>
                  <span className="score-v" style={{color: p.scoreColor}}>{p.score}</span>
                  <span className="score-dn">/100</span>
                  <span className="score-lbl">{p.label}</span>
                </div>
                <div className="ibtns">
                  <div className="ibtn">♡</div>
                  <div className="ibtn" style={{fontSize:'10px'}}>↗</div>
                </div>
              </div>
            </div>

            {/* Oliver Says */}
            <div className="oliver">
              <div className="ol-hd">
                <div className="ol-av">🫒</div>
                <span>Oliver Says:</span>
              </div>
              <p className="ol-body">{p.oliver}</p>
            </div>
            <span className="bd-lbl">Breakdown</span>
          </div>

          {/* Dots */}
          <div className="carousel-dots">
            {products.map((_, i) => (
              <div
                key={i}
                className={`dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
