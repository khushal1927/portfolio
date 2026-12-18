import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    id: 'ai-voice-agent',
    index: '01',
    title: 'AI Voice Agent',
    subtitle:
      'Natural spoken conversations and appointment booking; fast, reliable, cost-effective.',
    tags: ['Voice AI', 'Appointment Booking'],
    theme: 'voice',
    displayLines: ['AI VOICE', 'AGENT'],
    footerNote: 'Real-time speech · Natural dialogue',
  },
  {
    id: 'mental-health-buddy',
    index: '02',
    title: 'Mental Health Buddy',
    subtitle:
      'A student chatbot that listens and alerts a chosen emergency contact when someone needs help.',
    tags: ['Chatbot', 'Emergency Alert'],
    theme: 'buddy',
    displayLines: ['MENTAL HEALTH', 'BUDDY'],
    footerNote: 'Empathetic support · Safety first',
  },
  {
    id: 'next-project',
    index: '03',
    title: 'Next project',
    subtitle: 'A solo build in progress.',
    tags: ['Solo Build', 'In Progress'],
    theme: 'next',
    displayLines: ['NEXT', 'PROJECT'],
    footerNote: 'Solo build in progress',
    href: 'https://github.com/khushal1927',
    linkLabel: 'github.com/khushal1927',
  },
]

// Exact continuous S-wave curved ribbon shape matching the reference screenshot:
// - Center card (offset = 0): flat crisp rectangle (0..1)
// - Left card (offset = -1): left edge dips downward, curves smoothly up into center
// - Right card (offset = +1): left edge aligns with center, curves smoothly up toward top-right
function buildRibbonClipPath(offset) {
  const clamped = Math.max(-1.35, Math.min(1.35, offset))
  const mag = Math.min(1, Math.abs(clamped))
  const amp = mag * 0.16
  const curve = mag * 0.065

  if (mag < 0.01) {
    return 'M 0 0 L 1 0 L 1 1 L 0 1 Z'
  }

  // Both side cards rise gracefully left -> right along the continuous S-wave ribbon
  const topLeftY = amp
  const topRightY = 0
  const botLeftY = 1
  const botRightY = 1 - amp

  // Smooth opposing cubic control points for an authentic bent-ribbon feel
  const c1TopY = (topLeftY - curve * 0.9).toFixed(4)
  const c2TopY = (topRightY + curve * 0.35).toFixed(4)
  const c1BotY = (botRightY + curve * 0.35).toFixed(4)
  const c2BotY = (botLeftY - curve * 0.9).toFixed(4)

  return `M 0 ${topLeftY.toFixed(4)} C 0.34 ${c1TopY}, 0.66 ${c2TopY}, 1 ${topRightY.toFixed(4)} L 1 ${botRightY.toFixed(4)} C 0.66 ${c1BotY}, 0.34 ${c2BotY}, 0 ${botLeftY.toFixed(4)} Z`
}

function CardArtwork({ theme }) {
  if (theme === 'voice') {
    return (
      <div className="fp-art fp-art-voice" aria-hidden="true">
        <svg viewBox="0 0 360 240" fill="none" className="fp-art-svg">
          <circle cx="290" cy="120" r="36" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
          <circle cx="290" cy="120" r="66" stroke="rgba(255,255,255,0.11)" strokeWidth="1.1" />
          <circle cx="290" cy="120" r="98" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <circle cx="290" cy="120" r="132" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          {/* Minimal waveform bars */}
          {[
            [248, 108, 24],
            [260, 92, 56],
            [272, 100, 40],
            [284, 78, 84],
            [296, 94, 52],
            [308, 84, 72],
            [320, 102, 36],
            [332, 110, 20],
          ].map(([x, y, h], idx) => (
            <rect
              key={idx}
              x={x}
              y={y}
              width="4"
              height={h}
              rx="2"
              fill="rgba(255,255,255,0.68)"
              className="fp-wave-bar"
              style={{ animationDelay: `${idx * 0.14}s` }}
            />
          ))}
        </svg>
      </div>
    )
  }

  if (theme === 'buddy') {
    return (
      <div className="fp-art fp-art-buddy" aria-hidden="true">
        <div className="fp-buddy-halo" />
        <div className="fp-buddy-ring fp-buddy-ring-1" />
        <div className="fp-buddy-ring fp-buddy-ring-2" />
        <div className="fp-buddy-dot" />
      </div>
    )
  }

  return (
    <div className="fp-art fp-art-next" aria-hidden="true">
      <div className="fp-next-grid" />
      <div className="fp-next-corner fp-next-corner-tl" />
      <div className="fp-next-corner fp-next-corner-br" />
      <div className="fp-next-crosshair">+</div>
    </div>
  )
}

export default function FeaturedProjects() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const clipPathRefs = useRef([])
  const captionRef = useRef(null)
  const footerLabelRef = useRef(null)

  // Start on index 1 ("Mental Health Buddy") so all 3 cards form the iconic
  // symmetrical curved ribbon immediately on entry: left | CENTER (larger) | right
  const targetRef = useRef(1)
  const currentRef = useRef(1)
  const dragRef = useRef({ active: false, startX: 0, startVal: 1, moved: false })
  const wheelLockRef = useRef(0)
  const rafRef = useRef(0)

  const [activeIndex, setActiveIndex] = useState(1)
  const activeIndexRef = useRef(1)

  const updateCardTransforms = useCallback(() => {
    const pos = currentRef.current
    const stage = stageRef.current
    const vw = stage ? stage.clientWidth : window.innerWidth
    const isMobile = vw <= 768

    // Horizontal spacing so center card is prominent and both side cards frame it evenly
    const cardSpacing = isMobile ? vw * 0.78 : Math.min(vw * 0.355, 500)

    cardRefs.current.forEach((cardEl, i) => {
      if (!cardEl) return
      const offset = i - pos
      const absOff = Math.abs(offset)

      // Center card is larger & flat; both side cards are identical smaller size & curved away
      const scale = isMobile
        ? 1 - Math.min(absOff, 1.4) * 0.14
        : 1 - Math.min(absOff, 1.4) * 0.16
      const x = offset * cardSpacing
      // Slight S-curve vertical shift: left dips slightly down, right lifts slightly up
      const y = isMobile ? 0 : -offset * 28
      // 3D perspective tilt matching the curved ribbon reference
      const rotateY = isMobile ? -offset * 14 : -offset * 26
      const skewY = isMobile ? -offset * 3 : -offset * 9.5
      const rotateZ = isMobile ? 0 : -offset * 1.4
      const z = -absOff * 90
      const zIndex = Math.round(20 - absOff * 6)
      const opacity = absOff > 1.8 ? 0 : Math.max(0.55, 1 - absOff * 0.24)

      cardEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) skewY(${skewY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`
      cardEl.style.zIndex = `${zIndex}`
      cardEl.style.opacity = opacity.toFixed(3)

      // Apply curved S-wave SVG clipPath for desktop ribbon warp
      const clipPathNode = clipPathRefs.current[i]
      if (clipPathNode) {
        if (isMobile) {
          clipPathNode.setAttribute('d', 'M 0 0 L 1 0 L 1 1 L 0 1 Z')
        } else {
          clipPathNode.setAttribute('d', buildRibbonClipPath(offset))
        }
      }

      // Dim side cards slightly so center card pops clearly
      const dim = cardEl.querySelector('.fp-card-dim')
      if (dim) {
        dim.style.opacity = Math.min(0.36, absOff * 0.28).toFixed(3)
      }
    })

    const nearest = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.round(pos))
    )
    if (nearest !== activeIndexRef.current) {
      activeIndexRef.current = nearest
      setActiveIndex(nearest)
    }
  }, [])

  // Smooth spring animation loop converging currentRef -> targetRef
  useEffect(() => {
    let running = true
    const tick = () => {
      if (!running) return
      const diff = targetRef.current - currentRef.current
      if (!dragRef.current.active) {
        if (Math.abs(diff) > 0.0008) {
          currentRef.current += diff * 0.12
          updateCardTransforms()
        } else if (diff !== 0) {
          currentRef.current = targetRef.current
          updateCardTransforms()
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    updateCardTransforms()
    rafRef.current = requestAnimationFrame(tick)

    const onResize = () => updateCardTransforms()
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
    }
  }, [updateCardTransforms])

  // Entrance animation: 3 cards rise smoothly upward from below as the section scrolls in
  // (pure GPU transform, no marginTop reflow)
  useEffect(() => {
    const section = sectionRef.current
    const header = headerRef.current
    const stage = stageRef.current
    const caption = captionRef.current
    const footerLabel = footerLabelRef.current

    if (!section || !stage) return

    const ctx = gsap.context(() => {
      const sideInners = [cardRefs.current[0], cardRefs.current[2]]
        .filter(Boolean)
        .map((el) => el.querySelector('.fp-card-inner'))
        .filter(Boolean)
      const centerInner = cardRefs.current[1]?.querySelector('.fp-card-inner')

      gsap.set(header, { opacity: 0, y: 18 })
      gsap.set(caption, { opacity: 0, y: 16 })
      gsap.set(footerLabel, { opacity: 0, y: 20 })
      gsap.set(stage, { y: 90, opacity: 0 })
      if (centerInner) gsap.set(centerInner, { y: 28 })
      if (sideInners.length) gsap.set(sideInners, { y: 84 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          end: 'top 18%',
          scrub: true,
        },
      })

      tl.to(header, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0)
        .to(stage, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.05)
      if (centerInner) {
        tl.to(centerInner, { y: 0, duration: 0.65, ease: 'power3.out' }, 0.05)
      }
      if (sideInners.length) {
        tl.to(sideInners, { y: 0, duration: 0.75, ease: 'power3.out' }, 0.14)
      }
      tl.to(caption, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.48)
        .to(footerLabel, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.44)
    }, section)

    return () => ctx.revert()
  }, [])

  const snapTo = useCallback((idx) => {
    const clamped = Math.min(PROJECTS.length - 1, Math.max(0, idx))
    targetRef.current = clamped
  }, [])

  // Pointer drag / touch swipe
  const onPointerDown = (e) => {
    // Allow clicking GitHub link directly without triggering drag lock
    if (e.target.closest('a')) return
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startVal: currentRef.current,
      moved: false,
    }
    e.currentTarget.setPointerCapture?.(e.pointerId)
    e.currentTarget.classList.add('is-dragging')
  }

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 6) dragRef.current.moved = true

    const sensitivity = Math.max(240, window.innerWidth * 0.28)
    const next = dragRef.current.startVal - dx / sensitivity
    // Gentle rubber-band resistance at edges
    const clamped = Math.max(-0.35, Math.min(PROJECTS.length - 1 + 0.35, next))
    currentRef.current = clamped
    targetRef.current = clamped
    updateCardTransforms()
  }

  const onPointerUp = (e) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    e.currentTarget.classList.remove('is-dragging')
    const snapped = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.round(currentRef.current))
    )
    targetRef.current = snapped
  }

  // Horizontal mouse wheel / trackpad swipe + smart vertical wheel snapping
  const onWheel = useCallback(
    (e) => {
      const absX = Math.abs(e.deltaX)
      const absY = Math.abs(e.deltaY)

      // Horizontal trackpad / shift-wheel swipe always moves the ribbon
      if (absX > absY && absX > 6) {
        e.preventDefault()
        const now = performance.now()
        if (now - wheelLockRef.current < 340) return
        wheelLockRef.current = now
        snapTo(targetRef.current + (e.deltaX > 0 ? 1 : -1))
        return
      }

      // Vertical wheel steps cleanly between cards only if more cards remain
      // in that scroll direction — releases back to normal page scroll at edges.
      if (absY > 14 && Math.abs(targetRef.current - Math.round(targetRef.current)) < 0.2) {
        const cur = Math.round(targetRef.current)
        const dir = e.deltaY > 0 ? 1 : -1
        const next = cur + dir
        if (next >= 0 && next < PROJECTS.length) {
          e.preventDefault()
          e.stopPropagation()
          const now = performance.now()
          if (now - wheelLockRef.current < 420) return
          wheelLockRef.current = now
          snapTo(next)
        }
      }
    },
    [snapTo]
  )

  // Attach non-passive wheel listener so preventDefault works cleanly
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [onWheel])

  const activeProject = PROJECTS[activeIndex] || PROJECTS[1]

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="fp-section"
      aria-label="Featured Projects"
    >
      {/* Hidden SVG clip-path definitions dynamically updated for the smooth ribbon curve */}
      <svg className="fp-clip-defs" width="0" height="0" aria-hidden="true">
        <defs>
          {PROJECTS.map((proj, i) => (
            <clipPath
              key={proj.id}
              id={`fp-ribbon-clip-${i}`}
              clipPathUnits="objectBoundingBox"
            >
              <path
                ref={(el) => {
                  clipPathRefs.current[i] = el
                }}
                d="M 0 0 L 1 0 L 1 1 L 0 1 Z"
              />
            </clipPath>
          ))}
        </defs>
      </svg>

      {/* Top-left label */}
      <header ref={headerRef} className="fp-topbar">
        <span className="fp-eyebrow">FEATURED PROJECT</span>
        <span className="fp-hint" aria-hidden="true">
          Drag or scroll horizontally
        </span>
      </header>

      {/* 3D Curved Ribbon Stage */}
      <div
        ref={stageRef}
        className="fp-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project showcase"
      >
        <div className="fp-track">
          {PROJECTS.map((project, index) => {
            const isActive = activeIndex === index
            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`fp-card fp-card-${project.theme} ${isActive ? 'is-active' : ''}`}
                style={{
                  clipPath: `url(#fp-ribbon-clip-${index})`,
                  WebkitClipPath: `url(#fp-ribbon-clip-${index})`,
                }}
                onClick={() => {
                  if (!dragRef.current.moved && index !== activeIndex) {
                    snapTo(index)
                  }
                }}
              >
                <div className="fp-card-inner">
                  <CardArtwork theme={project.theme} />

                  <div className="fp-card-top">
                    <span className="fp-card-index">{project.index}</span>
                    <div className="fp-card-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="fp-card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="fp-card-middle">
                    <h3 className="fp-card-title">
                      {project.displayLines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </h3>
                  </div>

                  <div className="fp-card-bottom">
                    <span className="fp-card-note">{project.footerNote}</span>
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fp-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>

                  <div className="fp-card-dim" aria-hidden="true" />
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Centered active project caption under the carousel */}
      <div ref={captionRef} className="fp-caption">
        <p className="fp-caption-title">{activeProject.title}</p>
        <p className="fp-caption-sub">{activeProject.subtitle}</p>
        {activeProject.href && (
          <a
            href={activeProject.href}
            target="_blank"
            rel="noopener noreferrer"
            className="fp-caption-link"
          >
            {activeProject.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
        <div className="fp-dots" role="tablist" aria-label="Choose project">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Show ${proj.title}`}
              className={`fp-dot ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => snapTo(idx)}
            />
          ))}
        </div>
      </div>

      {/* Bottom-left category label matching reference screenshot */}
      <div ref={footerLabelRef} className="fp-footer">
        <span className="fp-category">PROJECTS</span>
      </div>
    </section>
  )
}
