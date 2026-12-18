import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PANELS = [
  {
    id: 'journey-intro',
    eyebrow: 'Foundation & Journey',
    metaLeft: 'Journey',
    metaRight: '00 / 03',
    pill: 'Overview',
    titleLines: ['WHERE', "I'VE BEEN"],
    description:
      'Education, core foundations, and the team projects shaping my path in software and data science.',
    nextGhostTop: '',
    nextGhostBottom: '',
    isIntro: true,
  },
  {
    id: 'education',
    eyebrow: 'Third Year',
    metaLeft: 'Education',
    metaRight: '01 / 03',
    pill: 'B.Tech',
    titleLines: ['B.TECH'],
    description:
      "Computer Science and Engineering (Data Science) at Vidyavardhini's College of Engineering and Technology. Currently in third year.",
    nextGhostTop: 'B.TECH',
    nextGhostBottom: 'EDUCATION · VCET',
  },
  {
    id: 'skills',
    eyebrow: 'Technical Stack',
    metaLeft: 'Core Skills',
    metaRight: '02 / 03',
    pill: 'Core skills',
    titleLines: ['CORE', 'SKILLS'],
    description:
      'Data structures and algorithms, Java, Python and frontend development.',
    nextGhostTop: 'CORE SKILLS',
    nextGhostBottom: 'DSA · JAVA · PYTHON',
  },
  {
    id: 'projects',
    eyebrow: 'Applied AI',
    metaLeft: 'Team Projects',
    metaRight: '03 / 03',
    pill: 'Team projects',
    titleLines: ['TEAM', 'PROJECTS'],
    description:
      'An AI voice agent for natural conversations and appointment booking, and a mental health buddy chatbot for students.',
    nextGhostTop: 'TEAM PROJECTS',
    nextGhostBottom: 'AI VOICE · CHATBOT',
  },
]

function GlitchTitle({ lines, className = '' }) {
  const content = lines.map((line, i) => (
    <span key={i} className="wib-title-line">
      {line}
    </span>
  ))

  return (
    <div className={`wib-title-stack ${className}`}>
      <h2 className="wib-title wib-title-main">{content}</h2>
      <span className="wib-title wib-title-echo" aria-hidden="true">
        {content}
      </span>
      <span className="wib-title wib-title-red" aria-hidden="true">
        {content}
      </span>
      <span className="wib-title wib-title-cyan" aria-hidden="true">
        {content}
      </span>
    </div>
  )
}

export default function WhereIveBeen() {
  const outerRef = useRef(null)
  const trackRef = useRef(null)
  const progressBarRef = useRef(null)
  const topLabelRef = useRef(null)
  const ghostItemRefs = useRef([])
  const pillRefs = useRef([])
  const panelRefs = useRef([])

  useEffect(() => {
    const outer = outerRef.current
    const track = trackRef.current
    const progressBar = progressBarRef.current
    const topLabel = topLabelRef.current

    if (!outer || !track) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 769px)', () => {
        const panelCount = PANELS.length
        const stepWidth = 88
        const totalShift = -(stepWidth * (panelCount - 1) - (100 - stepWidth))

        const layers = panelRefs.current.map((panelEl) => {
          if (!panelEl) return null
          return {
            main: panelEl.querySelector('.wib-title-main'),
            echo: panelEl.querySelector('.wib-title-echo'),
            red: panelEl.querySelector('.wib-title-red'),
            cyan: panelEl.querySelector('.wib-title-cyan'),
            lastActive: false,
          }
        })

        let lastActiveIdx = -1

        // Initialize ghost layers hidden so WHERE I'VE BEEN stays completely clean
        ghostItemRefs.current.forEach((el, i) => {
          if (!el) return
          el.style.opacity = '0'
          el.style.transform = `translate3d(${i * 18}%, 0, 0)`
        })

        const applyGlitch = (nodeSet, intensity, dir) => {
          if (!nodeSet || !nodeSet.main) return
          const amt = intensity < 0.04 ? 0 : Math.min(1, intensity)

          if (amt === 0) {
            if (!nodeSet.lastActive) return
            nodeSet.lastActive = false
            nodeSet.red.style.opacity = '0'
            nodeSet.cyan.style.opacity = '0'
            nodeSet.echo.style.opacity = '0'
            nodeSet.red.style.transform = 'translate3d(0,0,0)'
            nodeSet.cyan.style.transform = 'translate3d(0,0,0)'
            nodeSet.echo.style.transform = 'translate3d(0,0,0)'
            nodeSet.main.style.transform = 'translate3d(0,0,0)'
            return
          }

          nodeSet.lastActive = true
          const offset = (5 + amt * 13) * dir
          const skew = amt * 3.4 * dir

          nodeSet.red.style.opacity = (amt * 0.72).toFixed(2)
          nodeSet.cyan.style.opacity = (amt * 0.72).toFixed(2)
          nodeSet.echo.style.opacity = (amt * 0.42).toFixed(2)

          nodeSet.red.style.transform = `translate3d(${offset.toFixed(1)}px, ${(-amt * 2).toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg)`
          nodeSet.cyan.style.transform = `translate3d(${(-offset).toFixed(1)}px, ${(amt * 2).toFixed(1)}px, 0) skewX(${(-skew).toFixed(1)}deg)`
          nodeSet.echo.style.transform = `translate3d(${(offset * 1.85).toFixed(1)}px, 0, 0)`
          nodeSet.main.style.transform = `skewX(${(skew * 0.35).toFixed(2)}deg)`
        }

        gsap.set(track, { x: 0 })

        // Pure CSS sticky outer track (zero GSAP pin-spacer overlap with About!)
        const tween = gsap.to(track, {
          x: `${totalShift}vw`,
          ease: 'none',
          scrollTrigger: {
            trigger: outer,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => {
              const p = self.progress
              if (progressBar) {
                progressBar.style.transform = `scaleX(${p.toFixed(4)})`
              }

              const exact = p * (panelCount - 1)
              const active = Math.min(panelCount - 1, Math.max(0, Math.round(exact)))

              if (active !== lastActiveIdx) {
                lastActiveIdx = active
                if (topLabel) {
                  topLabel.textContent = PANELS[active].metaLeft
                }
                pillRefs.current.forEach((el, i) => {
                  if (el) el.classList.toggle('is-active', i + 1 === active)
                })
              }

              // Keep WHERE I'VE BEEN completely free of ghost text; fade the ghost
              // animation in smoothly once the user starts scrolling toward B.Tech.
              const ghostGate = Math.min(1, Math.max(0, (exact - 0.12) / 0.35))

              for (let i = 0; i < ghostItemRefs.current.length; i++) {
                const el = ghostItemRefs.current[i]
                if (!el) continue
                const dist = i - exact
                const absDist = Math.abs(dist)
                const op =
                  absDist >= 1 ? 0 : Math.pow(1 - absDist, 1.35) * ghostGate
                el.style.opacity = op.toFixed(3)
                el.style.transform = `translate3d(${(dist * 22).toFixed(2)}%, 0, 0)`
              }

              const frac = exact - Math.floor(exact)
              const midCurve = Math.min(frac, 1 - frac) * 2
              const glitchBase = midCurve > 0.18 ? (midCurve - 0.18) / 0.82 : 0

              for (let i = 0; i < layers.length; i++) {
                const delta = Math.abs(exact - i)
                const localIntensity =
                  delta < 1.1 ? glitchBase * (1 - Math.abs(delta - 0.5) * 0.7) : 0
                applyGlitch(layers[i], localIntensity, i % 2 === 0 ? 1 : -1)
              }
            },
          },
        })

        return () => tween.kill()
      })

      mm.add('(max-width: 768px)', () => {
        gsap.set(track, { clearProps: 'transform' })
      })

      return () => mm.revert()
    }, outer)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={outerRef} id="where-ive-been" className="wib-scroll-track">
      <section className="wib-section" aria-label="Where I've Been">
        <div className="wib-topbar" aria-hidden="true">
          <span ref={topLabelRef} className="wib-topbar-label">
            {PANELS[0].metaLeft}
          </span>
          <div className="wib-progress-track">
            <div ref={progressBarRef} className="wib-progress-fill" />
          </div>
        </div>

        {/* Stacked GPU-composited ghost titles matching the NEXT slide during transitions */}
        <div className="wib-ghost-layer" aria-hidden="true">
          {PANELS.map((panel, i) => (
            <div
              key={panel.id}
              ref={(el) => {
                ghostItemRefs.current[i] = el
              }}
              className="wib-ghost-item"
            >
              <div className="wib-ghost-row">{panel.nextGhostTop}</div>
            </div>
          ))}
        </div>

        {/* Horizontal scroll track (always horizontal on desktop, vertical stack <= 768px) */}
        <div ref={trackRef} className="wib-track">
          {PANELS.map((panel, index) => (
            <article
              key={panel.id}
              ref={(el) => {
                panelRefs.current[index] = el
              }}
              className={`wib-panel ${panel.isIntro ? 'wib-panel-intro' : ''}`}
            >
              <div className="wib-panel-inner">
                <div className="wib-meta-row">
                  <span className="wib-pill-badge">{panel.eyebrow}</span>
                  <span className="wib-meta-divider" aria-hidden="true" />
                  <span className="wib-meta-count">{panel.metaRight}</span>
                </div>

                <GlitchTitle lines={panel.titleLines} />

                <p className="wib-description">{panel.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom-left minimal navigation indicator */}
        <div className="wib-bottom-pills" aria-hidden="true">
          {PANELS.slice(1).map((panel, idx) => (
            <span
              key={panel.id}
              ref={(el) => {
                pillRefs.current[idx] = el
              }}
              className="wib-bottom-pill"
            >
              {panel.pill}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
