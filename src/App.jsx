
import { useRef, useState } from 'react'
import './App.css'
import profileImage from './assets/profile.png'

const links = [
  {
    label: 'Instagram',
    subtitle: '@rtocastro',
    href: 'https://instagram.com/rtocastro',
    icon: '📸',
  },
  {
    label: 'Threads',
    subtitle: '@rtocastro',
    href: 'https://www.threads.com/@rtocastro',
    icon: '🧵',
  },
  {
    label: 'Geek-E-Garments',
    subtitle: 'Printify Shop',
    href: 'https://geek-e-garments.printify.me/',
    icon: '🐱',
  },
  {
    label: "R'To",
    subtitle: 'Music + Projects',
    href: 'https://aretoe.onrender.com',
    icon: '🎛️',
  },
  {
    label: 'Thee Zombie Apocalypse',
    subtitle: 'Band',
    href: 'https://theezombieapocalypse.onrender.com',
    icon: '☣️',
  },
  {
    label: 'The Fruit Bat',
    subtitle: 'Community + Gardening',
    href: 'https://www.thefruitbat.org',
    icon: '🦇',
  },
]

function SocialLink({ label, subtitle, href, icon }) {
  return (
    <a
      className="social-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="social-icon" aria-hidden="true">
        {icon}
      </div>

      <div className="social-copy">
        <span className="social-label">{label}</span>
        <span className="social-subtitle">{subtitle}</span>
      </div>

      <span className="social-arrow" aria-hidden="true">
        ›
      </span>
    </a>
  )
}

function Veins() {
  return (
    <svg
      className="veins"
      viewBox="0 0 400 800"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          strokeWidth="10"
          d="M0 20 L35 45 20 75 52 105
             M35 45 L72 28
             M20 75 L0 98"
        />

        <path
          strokeWidth="8"
          d="M400 0 L370 40 384 75 350 110
             M370 40 L340 25
             M384 75 L400 95"
        />

        <path
          strokeWidth="9"
          d="M0 520 L28 550 12 590 42 630
             M28 550 L55 530"
        />

        <path
          strokeWidth="10"
          d="M400 560 L365 595 385 635 350 675
             M365 595 L335 580"
        />

        <path
          strokeWidth="11"
          d="M30 800 L48 755 24 720
             M48 755 L80 735"
        />

        <path
          strokeWidth="10"
          d="M370 800 L345 760 370 720
             M345 760 L310 745"
        />
      </g>
    </svg>
  )
}

function App() {
  const eyeRef = useRef(null)
  const [eyePosition, setEyePosition] = useState({
    x: 0,
    y: 0,
  })

  function moveEye(event) {
    if (!eyeRef.current) return

    const rect = eyeRef.current.getBoundingClientRect()

    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)

    const distance = Math.hypot(dx, dy)
    const limit = 9
    const scale = Math.min(1, limit / (distance || 1))

    setEyePosition({
      x: dx * scale,
      y: dy * scale,
    })
  }

  function resetEye() {
    setEyePosition({ x: 0, y: 0 })
  }

  return (
    <main
      className="page"
      onPointerMove={moveEye}
      onPointerDown={moveEye}
      onPointerLeave={resetEye}
    >
      <div className="watch-card">
        <Veins />

        <section className="profile">
          <div className="avatar">
            <img
              src={profileImage}
              alt="RToCastro avatar"
            />
          </div>

          <div className="profile-copy">
            <span className="eyebrow">
              YOU'VE BEEN SPOTTED
            </span>

            <h1>RToCastro</h1>
            <p>Eye see you.</p>
          </div>
        </section>

        <div className="divider" aria-hidden="true">
          <span />
          <span className="divider-eye">◉</span>
          <span />
        </div>

        <nav className="links" aria-label="Social links">
          {links.map((link) => (
            <SocialLink key={link.label} {...link} />
          ))}
        </nav>

        <footer className="footer">
          <div
            className="eyeball"
            ref={eyeRef}
            aria-hidden="true"
          >
            <div className="eye-veins" />

            <div
              className="iris"
              style={{
                '--eye-x': `${eyePosition.x}px`,
                '--eye-y': `${eyePosition.y}px`,
              }}
            >
              <div className="pupil" />
            </div>
          </div>

          <span className="footer-copy">
            KEEP AN EYE OUT
          </span>

          <span className="footer-subtitle">
            Thanks for looking.
          </span>
        </footer>
      </div>
    </main>
  )
}

export default App
