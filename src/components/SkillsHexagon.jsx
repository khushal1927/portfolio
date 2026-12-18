import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SKILLS = [
  {
    id: 'dsa',
    name: 'DSA',
    eyebrow: '01 · FOUNDATIONS',
    tagline: 'Trees, graphs, dynamic programming & problem solving',
    chip: 'O(log n)',
    tone: 'light',
    href: 'https://leetcode.com/u/Khushal1927/',
    linkLabel: 'LeetCode',
  },
  {
    id: 'java',
    name: 'Java',
    eyebrow: '02 · BACKEND & OOP',
    tagline: 'Clean object-oriented systems, collections & concurrency',
    chip: 'JVM · OOP',
    tone: 'silver',
  },
  {
    id: 'python',
    name: 'Python',
    eyebrow: '03 · DATA & AI',
    tagline: 'Data pipelines, scripting, ML workflows & rapid prototyping',
    chip: 'DATA · ML',
    tone: 'dark',
  },
  {
    id: 'frontend',
    name: 'Frontend',
    eyebrow: '04 · INTERFACES',
    tagline: 'Responsive React UIs, smooth GSAP motion & modern CSS',
    chip: 'REACT · GSAP',
    tone: 'mist',
  },
  {
    id: 'voice-ai',
    name: 'Voice AI',
    eyebrow: '05 · CONVERSATIONAL',
    tagline: 'Low-latency spoken agents & automated appointment booking',
    chip: 'REAL-TIME',
    tone: 'obsidian',
  },
  {
    id: 'chatbots',
    name: 'Chatbots',
    eyebrow: '06 · APPLIED AI',
    tagline: 'Empathetic student support with emergency contact alerts',
    chip: 'NLP · SAFETY',
    tone: 'slate',
  },
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Wrap angle delta into [-180, 180]
function normalizeDeg(deg) {
  let d = ((deg + 180) % 360 + 360) % 360 - 180
  return d
}

function SkillArt({ id }) {
  if (id === 'dsa') {
    return (
      <svg className="sk-card-art" viewBox="0 0 220 130" fill="none" aria-hidden="true">
        <line x1="110" y1="34" x2="68" y2="74" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
        <line x1="110" y1="34" x2="152" y2="74" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
        <line x1="68" y1="74" x2="44" y2="104" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" />
        <line x1="68" y1="74" x2="92" y2="104" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" />
        <line x1="152" y1="74" x2="176" y2="104" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" />
        <circle cx="110" cy="34" r="6" fill="currentColor" fillOpacity="0.55" />
        <circle cx="68" cy="74" r="5" fill="currentColor" fillOpacity="0.4" />
        <circle cx="152" cy="74" r="5" fill="currentColor" fillOpacity="0.4" />
        <circle cx="44" cy="104" r="3.5" fill="currentColor" fillOpacity="0.25" />
        <circle cx="92" cy="104" r="3.5" fill="currentColor" fillOpacity="0.25" />
        <circle cx="176" cy="104" r="3.5" fill="currentColor" fillOpacity="0.25" />
      </svg>
    )
  }

  if (id === 'java') {
    return (
      <svg className="sk-card-art" viewBox="0 0 220 130" fill="none" aria-hidden="true">
        <rect x="130" y="22" width="66" height="22" rx="4" stroke="currentColor" strokeOpacity="0.22" />
        <rect x="130" y="54" width="66" height="22" rx="4" stroke="currentColor" strokeOpacity="0.16" />
        <rect x="130" y="86" width="66" height="22" rx="4" stroke="currentColor" strokeOpacity="0.12" />
        <line x1="163" y1="44" x2="163" y2="54" stroke="currentColor" strokeOpacity="0.2" />
        <line x1="163" y1="76" x2="163" y2="86" stroke="currentColor" strokeOpacity="0.16" />
      </svg>
    )
  }

  if (id === 'python') {
    return (
      <svg className="sk-card-art" viewBox="0 0 220 130" fill="none" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, idx) => {
          const col = idx % 6
          const row = Math.floor(idx / 6)
          return (
            <circle
              key={idx}
              cx={134 + col * 13}
              cy={34 + row * 16}
              r={(col + row) % 2 === 0 ? 2.6 : 1.5}
              fill="currentColor"
              fillOpacity={0.14 + ((idx * 7) % 10) * 0.04}
            />
          )
        })}
      </svg>
    )
  }

  if (id === 'frontend') {
    return (
      <svg className="sk-card-art" viewBox="0 0 220 130" fill="none" aria-hidden="true">
        <rect x="122" y="22" width="80" height="82" rx="6" stroke="currentColor" strokeOpacity="0.2" />
        <line x1="122" y1="38" x2="202" y2="38" stroke="currentColor" strokeOpacity="0.16" />
        <rect x="132" y="48" width="60" height="14" rx="2" fill="currentColor" fillOpacity="0.1" />
        <rect x="132" y="69" width="27" height="25" rx="2" fill="currentColor" fillOpacity="0.08" />
        <rect x="165" y="69" width="27" height="25" rx="2" fill="currentColor" fillOpacity="0.14" />
      </svg>
    )
  }

  if (id === 'voice-ai') {
    return (
      <svg className="sk-card-art" viewBox="0 0 220 130" fill="none" aria-hidden="true">
        {[18, 34, 52, 30, 62, 40, 22].map((h, i) => (
          <rect
            key={i}
            x={136 + i * 9}
            y={65 - h / 2}
            width="4"
            height={h}
            rx="2"
            fill="currentColor"
            fillOpacity={0.28 + (i === 4 ? 0.35 : 0)}
          />
        ))}
      </svg>
    )
  }

  return (
    <svg className="sk-card-art" viewBox="0 0 220 130" fill="none" aria-hidden="true">
      <rect x="124" y="26" width="58" height="24" rx="12" stroke="currentColor" strokeOpacity="0.26" />
      <rect x="140" y="60" width="62" height="24" rx="12" fill="currentColor" fillOpacity="0.12" />
      <rect x="128" y="92" width="44" height="18" rx="9" stroke="currentColor" strokeOpacity="0.18" />
    </svg>
  )
}

export default function SkillsHexagon() {
  const outerRef = useRef(null)
  const centerLabelRef = useRef(null)
  const activeTitleRef = useRef(null)
  const activeSubRef = useRef(null)
  const activeWrapRef = useRef(null)
  const hintRef = useRef(null)
  const cardRefs = useRef([])
  const listRefs = useRef([])
  const triggerRef = useRef(null)

  useEffect(() => {
    const outer = outerRef.current
    const centerLabel = centerLabelRef.current
    const activeWrap = activeWrapRef.current
    const activeTitle = activeTitleRef.current
    const activeSub = activeSubRef.current
    const hint = hintRef.current

    if (!outer) return

    const count = SKILLS.length
    const stepDeg = 360 / count // 60deg

    let lastActiveIdx = -1

    const getMetrics = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      if (vw <= 768) {
        const w = Math.min(138, vw * 0.34)
        const h = w * 0.64
        // Apothem of inner regular hexagon + half card height so inner edges kiss neatly
        const hexRadius = w * 0.866 + h * 0.5 + 4
        const drumRadius = Math.max(150, Math.min(205, vh * 0.25))
        return { w, h, hexRadius, drumRadius, isMobile: true }
      }
      const w = Math.min(232, Math.max(168, Math.min(vw * 0.175, vh * 0.285)))
      const h = w * 0.62
      const hexRadius = w * 0.866 + h * 0.5 + 6
      const drumRadius = Math.max(210, Math.min(285, vh * 0.35))
      return { w, h, hexRadius, drumRadius, isMobile: false }
    }

    const renderState = (progress) => {
      const { w, h, hexRadius, drumRadius } = getMetrics()

      // Phase map (0 -> 1):
      //   0.00 -> 0.22: Flat hexagon ring around "SKILLS '26" gently rotating
      //   0.22 -> 0.42: Smoothly morphs from hexagon ring -> 3D vertical drum
      //   0.42 -> 1.00: 3D vertical drum rotates smoothly through all 6 skills
      const morphRaw = clamp01((progress - 0.22) / 0.2)
      const morph = easeInOutCubic(morphRaw)

      // Gentle hexagon spin while entering, then full 3D drum rotation across all 6 cards
      const hexSpin = clamp01(progress / 0.24) * 32
      const drumSpin = clamp01((progress - 0.36) / 0.64) * (stepDeg * (count - 1))

      // Fade "SKILLS '26" cleanly out as the hexagon unfolds into the 3D drum
      if (centerLabel) {
        const labelOp = 1 - clamp01((progress - 0.18) / 0.16)
        const labelScale = lerp(1, 0.84, 1 - labelOp)
        centerLabel.style.opacity = labelOp.toFixed(3)
        centerLabel.style.transform = `translate3d(-50%, -50%, 0) scale(${labelScale.toFixed(3)})`
      }

      // Fade active left-side skill label cleanly in once the 3D drum takes center stage
      if (activeWrap) {
        const sideOp = clamp01((progress - 0.34) / 0.16)
        activeWrap.style.opacity = sideOp.toFixed(3)
        activeWrap.style.transform = `translate3d(${lerp(-18, 0, sideOp).toFixed(1)}px, -50%, 0)`
      }

      if (hint) {
        const hintOp = progress > 0.96 ? 0.35 : 0.85
        hint.style.opacity = hintOp.toFixed(2)
      }

      let frontIdx = 0
      let minAbsAngle = 999

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        el.style.width = `${w.toFixed(1)}px`
        el.style.height = `${h.toFixed(1)}px`

        // Hexagon position (0deg = top, 60deg = top-right, ... clockwise)
        const hAngleDeg = i * stepDeg + hexSpin
        const hRad = (hAngleDeg * Math.PI) / 180
        const hx = Math.sin(hRad) * hexRadius
        const hy = -Math.cos(hRad) * hexRadius
        // Tilt slightly inward in 3D while preserving crisp hexagon ring alignment
        const hRotZ = hAngleDeg

        // 3D Vertical Drum position (card nearest 0deg sits front-and-center)
        const dAngleDeg = normalizeDeg(i * stepDeg - drumSpin)
        const absDAngle = Math.abs(dAngleDeg)
        const dRad = (dAngleDeg * Math.PI) / 180
        const dy = Math.sin(dRad) * drumRadius * 0.96
        const dz = Math.cos(dRad) * drumRadius - drumRadius
        const dRotX = -dAngleDeg * 0.92
        const dScale = lerp(0.84, 1.38, Math.pow(Math.max(0, Math.cos(dRad)), 2.2))

        if (absDAngle < minAbsAngle) {
          minAbsAngle = absDAngle
          frontIdx = i
        }

        // Blend smoothly between Hexagon Ring & 3D Drum
        const x = lerp(hx, 0, morph)
        const y = lerp(hy, dy, morph)
        const z = lerp(0, dz, morph)
        const rotX = lerp(8, dRotX, morph) // slight 3D face-in tilt on hexagon ring too
        const rotZ = lerp(hRotZ, 0, morph)
        const scale = lerp(1, dScale, morph)

        // During hexagon mode all 6 cards stay crisp & fully visible;
        // during 3D drum mode rear cards softly fade out behind the front card.
        const drumOp = absDAngle > 108 ? 0 : Math.pow(Math.max(0, Math.cos((absDAngle / 108) * (Math.PI / 2))), 0.65)
        const opacity = lerp(1, drumOp, morph)

        const zIndex = morph < 0.3 ? 10 + i : Math.round(100 - absDAngle * 0.6)

        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = `${zIndex}`
        el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none'

        // Subtle focus elevation on the front-most card in the hexagon ring
        const isFront = i === frontIdx && morph > 0.35
        el.classList.toggle('is-front', isFront)
      }

      // When resting in hexagon view (progress < 0.32), highlight whichever card is closest to top
      if (progress < 0.32) {
        let bestTop = 0
        let bestDist = 999
        for (let i = 0; i < count; i++) {
          const d = Math.abs(normalizeDeg(i * stepDeg + hexSpin))
          if (d < bestDist) {
            bestDist = d
            bestTop = i
          }
        }
        frontIdx = bestTop
      }

      if (frontIdx !== lastActiveIdx) {
        lastActiveIdx = frontIdx
        const sk = SKILLS[frontIdx]
        if (activeTitle) activeTitle.textContent = sk.name
        if (activeSub) activeSub.textContent = sk.tagline
        listRefs.current.forEach((btn, idx) => {
          if (btn) btn.classList.toggle('is-active', idx === frontIdx)
        })
      }
    }

    // Initial Hexagon Ring paint
    renderState(0)

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: outer,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => renderState(self.progress),
      })
      triggerRef.current = st
    }, outer)

    const onResize = () => {
      const p = triggerRef.current ? triggerRef.current.progress : 0
      renderState(p)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      triggerRef.current = null
      ctx.revert()
    }
  }, [])

  // Allow clicking any skill in the right monospace list to jump cleanly to it
  const scrollToSkill = (idx) => {
    const st = triggerRef.current
    if (!st) return
    const targetProgress = 0.38 + (idx / (SKILLS.length - 1)) * 0.62
    const targetY = st.start + (st.end - st.start) * targetProgress
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  return (
    <div ref={outerRef} id="skills" className="sk-scroll-track">
      <section className="sk-section" aria-label="Skills Hexagon Gallery">
        {/* Top-left subtle label */}
        <div className="sk-topbar">
          <span className="sk-eyebrow">TECHNICAL ARSENAL</span>
        </div>

        {/* Left active skill title (revealed smoothly as ring morphs into 3D drum) */}
        <div ref={activeWrapRef} className="sk-active-info" aria-live="polite">
          <h3 ref={activeTitleRef} className="sk-active-title">
            {SKILLS[0].name}
          </h3>
          <p ref={activeSubRef} className="sk-active-sub">
            {SKILLS[0].tagline}
          </p>
        </div>

        {/* 3D Stage holding the 6 hexagon / drum skill cards + center SKILLS '26 label */}
        <div className="sk-stage">
          <div ref={centerLabelRef} className="sk-center-label">
            SKILLS &rsquo;26
          </div>

          <div className="sk-ring">
            {SKILLS.map((skill, idx) => (
              <article
                key={skill.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                className={`sk-card sk-card-${skill.tone}`}
                onClick={() => scrollToSkill(idx)}
              >
                <div className="sk-card-inner">
                  <SkillArt id={skill.id} />
                  <div className="sk-card-head">
                    <span className="sk-card-eyebrow">{skill.eyebrow}</span>
                    <span className="sk-card-chip">{skill.chip}</span>
                  </div>
                  <div className="sk-card-foot">
                    <span className="sk-card-name">{skill.name}</span>
                    {skill.href && (
                      <a
                        href={skill.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sk-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {skill.linkLabel} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right-side monospace skills list with active highlight */}
        <nav className="sk-list" aria-label="Skills Index">
          {SKILLS.map((skill, idx) => (
            <button
              key={skill.id}
              ref={(el) => {
                listRefs.current[idx] = el
              }}
              type="button"
              className={`sk-list-item ${idx === 0 ? 'is-active' : ''}`}
              onClick={() => scrollToSkill(idx)}
            >
              {skill.name}
            </button>
          ))}
        </nav>

        {/* Bottom hint */}
        <div ref={hintRef} className="sk-hint-wrap" aria-hidden="true">
          <span className="sk-hint-pill">Scroll to see more</span>
        </div>
      </section>
    </div>
  )
}
