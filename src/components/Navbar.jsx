import React, { useState } from 'react'
import './Navbar.css'

const OliveLogo = () => (
  <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
    <ellipse cx="23" cy="29" rx="13" ry="14.5" fill="#7aaa3a"/>
    <ellipse cx="18" cy="23" rx="4.5" ry="5.5" fill="#9acc52" opacity=".5"/>
    <path d="M23 15.5 Q25 9 31.5 7" stroke="#4a7a1e" strokeWidth="2.1" strokeLinecap="round" fill="none"/>
    <ellipse cx="32.5" cy="6" rx="5" ry="2.8" fill="#7aaa3a" transform="rotate(-20 32.5 6)"/>
    <circle cx="19.5" cy="27.5" r="1.7" fill="#2d4a1e"/>
    <circle cx="28" cy="27.5" r="1.7" fill="#2d4a1e"/>
    <path d="M19.5 33 Q23.5 36 28 33" stroke="#2d4a1e" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
)

const AppleIcon = ({ color = 'white' }) => (
  <svg width="14" height="18" viewBox="0 0 15 19" fill="none">
    <path d="M12.2 9.8c-.02-2 1.62-2.95 1.69-3-.92-1.35-2.35-1.54-2.85-1.57-1.22-.13-2.38.72-3 .72-.6 0-1.57-.7-2.57-.68-1.33.02-2.55.77-3.23 1.96C.87 9.55 1.84 13.62 3.33 15.8c.75 1.1 1.65 2.33 2.83 2.28 1.14-.05 1.57-.73 2.96-.73s1.76.73 2.98.7c1.22-.02 2-1.12 2.74-2.22.76-1.11 1.17-2.33 1.19-2.39-.03-.01-2.02-.77-2.09-2.96zM10.63 3.81c.62-.74 1.03-1.79.91-2.83-.89.04-1.98.6-2.61 1.34-.58.65-1.07 1.7-.94 2.71.99.07 2.02-.51 2.64-1.22z" fill={color}/>
  </svg>
)

const solutionsItems = [
  { title: 'Allergy Scanning', desc: 'Scan groceries and even bottled water to reveal hidden ingredients' },
  { title: 'Gluten Free Scanning', desc: 'Wheat, barley, rye, or their derivatives, the scanner flags any gluten-containing ingredients' },
  { title: 'Dairy and Lactose Scanning', desc: 'Detect common dairy-derived ingredients like casein, whey, lactose, and more' },
  { title: 'Ingredient Checking', desc: 'Decode complex ingredient labels in seconds, with easy-to-understand alerts' },
]

const blogItems = [
  { emoji: '🌾', title: 'Modern-Day Miracle in Salinas, California', desc: "One author's journey from faith-based organic advocacy to witnessing a…" },
  { emoji: '🥚', title: "We Bought Eggs From Every Store… What We Discovered About 'Pasture-Free,' 'Free-Range,' and 'Cage-Free' Will SHOCK You!", desc: 'Not all eggs are created equal. We decoded the confusing labels on egg…' },
]

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)

  return (
    <nav className="navbar">
      <a href="#" className="nav-logo">
        <OliveLogo />
        <span className="logo-word">live</span>
      </a>

      <ul className="nav-links">
        {['Solutions', 'Features', 'Pricing', 'Blog', 'Restaurants', 'Food'].map((item) => {
          const hasDropdown = item === 'Solutions' || item === 'Blog' || item === 'Food'
          return (
            <li
              key={item}
              className="nav-item"
              onMouseEnter={() => hasDropdown && setOpenMenu(item)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <a href="#" className="nav-link">
                {item} {hasDropdown && <span className="chevron">▾</span>}
              </a>

              {openMenu === 'Solutions' && item === 'Solutions' && (
                <div className="dropdown solutions-drop">
                  <div className="drop-grid">
                    {solutionsItems.map(s => (
                      <div className="drop-item" key={s.title}>
                        <h4>{s.title}</h4>
                        <p>{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'Blog' && item === 'Blog' && (
                <div className="dropdown blog-drop">
                  {blogItems.map(b => (
                    <div className="blog-item" key={b.title}>
                      <div className="blog-thumb">{b.emoji}</div>
                      <div>
                        <h4>{b.title}</h4>
                        <p>{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="nav-actions">
        <button className="btn-signin">Sign in</button>
        <a href="#" className="btn-get">
          Get Olive
          <span className="arrow-circle">→</span>
        </a>
      </div>
    </nav>
  )
}

export { AppleIcon }
