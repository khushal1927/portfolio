import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import portraitImg from '../assets/portrait.png'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Hero({ ready, reducedMotion }) {
  const heroRef = useRef(null)
  const navRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const portraitRef = useRef(null)
  const metaLeftRef = useRef(null)
  const metaRightRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    if (reducedMotion) {
      gsap.set(
        [
          navRef.current,
          line1Ref.current,
          line2Ref.current,
          portraitRef.current,
          metaLeftRef.current,
          metaRightRef.current,
        ],
        { opacity: 1, y: 0, scale: 1 }
      )
      return
    }

    if (!ready) {
      gsap.set(navRef.current, { opacity: 0, y: -12 })
      gsap.set(line1Ref.current, { opacity: 0, y: 24, filter: 'blur(14px)' })
      gsap.set(line2Ref.current, { opacity: 0, y: 28, filter: 'blur(14px)' })
      gsap.set(portraitRef.current, { opacity: 0, y: 24, scale: 0.985 })
      gsap.set([metaLeftRef.current, metaRightRef.current], { opacity: 0, y: 14 })
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to(navRef.current, { opacity: 1, y: 0, duration: 0.7 })
        .to(
          line1Ref.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.95 },
          '-=0.52'
        )
        .to(
          line2Ref.current,
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0 },
          '-=0.78'
        )
        .to(
          portraitRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: 'power2.out' },
          '-=0.82'
        )
        .to(
          [metaLeftRef.current, metaRightRef.current],
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          '-=0.7'
        )
    }, hero)

    return () => ctx.revert()
  }, [ready, reducedMotion])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <section ref={heroRef} className="hero" id="top" aria-label="Portfolio Hero">
      <header ref={navRef} className="hero-nav">
        <a href="#top" className="hero-brand" aria-label="KHUSHAL. Home">
          KHUSHAL<span className="hero-brand-dot">.</span>
        </a>

        <nav className="hero-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="hero-link">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`hero-menu-btn ${menuOpen ? 'is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </header>

      {menuOpen && (
        <nav className="hero-mobile-menu" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hero-mobile-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <div className="hero-center">
        <h1 className="hero-headline">
          <span ref={line1Ref} className="hero-line hero-line-top">
            EXPLORE MY
          </span>
          <span ref={line2Ref} className="hero-line hero-line-bottom">
            PORTFOLIO
          </span>
        </h1>
      </div>

      <div ref={portraitRef} className="hero-portrait-wrap" aria-hidden="true">
        <img
          src={portraitImg}
          alt="Silhouette portrait of Khushal"
          className="hero-portrait"
          draggable="false"
        />
      </div>

      <div ref={metaLeftRef} className="hero-meta-left">
        <p className="hero-role">B.Tech &middot; CSE (Data Science)</p>
        <span className="hero-arrow" aria-hidden="true">
          ↘
        </span>
      </div>

      <div ref={metaRightRef} className="hero-meta-right">
        <p className="hero-intro-copy">
          I am passionate about building data-driven solutions and clean web
          experiences that stand out.
        </p>
        <ul className="hero-tags" aria-label="Focus areas">
          <li>Data Science</li>
          <li>Machine Learning</li>
          <li>Web Development</li>
        </ul>
      </div>
    </section>
  )
}
