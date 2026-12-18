import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import starrySkyImg from '../assets/starry-sky.jpg'

gsap.registerPlugin(ScrollTrigger)

const ABOUT_COPY =
  "I'm Khushal, a B.Tech student at Vidyavardhini's College of Engineering and Technology. I enjoy data structures and algorithms, and I build with Java, Python and modern frontend tools. My recent work includes an AI voice agent that books appointments and a mental health chatbot that alerts a trusted contact in an emergency."

export default function About() {
  const outerRef = useRef(null)
  const cardRef = useRef(null)
  const frameRef = useRef(null)
  const wordLeftRef = useRef(null)
  const wordRightRef = useRef(null)
  const splitWrapRef = useRef(null)
  const spotlightRef = useRef(null)
  const figureRef = useRef(null)
  const topMetaRef = useRef(null)
  const bottomContentRef = useRef(null)

  useEffect(() => {
    const outer = outerRef.current
    const card = cardRef.current
    const frame = frameRef.current
    const wordLeft = wordLeftRef.current
    const wordRight = wordRightRef.current
    const splitWrap = splitWrapRef.current
    const spotlight = spotlightRef.current
    const figure = figureRef.current
    const topMeta = topMetaRef.current
    const bottomContent = bottomContentRef.current

    if (
      !outer ||
      !card ||
      !frame ||
      !wordLeft ||
      !wordRight ||
      !splitWrap ||
      !spotlight ||
      !figure ||
      !topMeta ||
      !bottomContent
    ) {
      return
    }

    const applyRect = (r) => {
      const top = r.top.toFixed(2)
      const right = r.right.toFixed(2)
      const bottom = r.bottom.toFixed(2)
      const left = r.left.toFixed(2)
      const rad = r.radius.toFixed(1)

      const cp = `inset(${top}% ${right}% ${bottom}% ${left}% round ${rad}px)`
      card.style.clipPath = cp
      card.style.webkitClipPath = cp

      frame.style.top = `${top}%`
      frame.style.right = `${right}%`
      frame.style.bottom = `${bottom}%`
      frame.style.left = `${left}%`
      frame.style.borderRadius = `${rad}px`
      frame.style.opacity = `${r.borderOpacity.toFixed(3)}`
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 721px)', () => {
        // Explicit numeric inset object guarantees dead-center symmetry on every frame
        const rect = {
          top: 26,
          right: 38,
          bottom: 26,
          left: 38,
          radius: 16,
          borderOpacity: 1,
        }
        applyRect(rect)

        gsap.set(wordLeft, { x: 0, opacity: 1 })
        gsap.set(wordRight, { x: 0, opacity: 1 })
        gsap.set(splitWrap, { opacity: 1 })
        gsap.set(spotlight, { opacity: 0.72 })
        gsap.set(figure, { opacity: 0, y: 10, scale: 0.72 })
        gsap.set(topMeta, { opacity: 0, y: -14 })
        gsap.set(bottomContent, { opacity: 0, y: 24 })

        // Pure CSS sticky outer track (no GSAP pin-spacer collision possible!)
        // Total timeline duration = 1.0 so phases map 1:1 with scroll progress:
        //   0.00 -> 0.34: Centered square grows into horizontal rectangle while ABOUT / ME split
        //   0.34 -> 0.62: Rectangle expands symmetrically to full viewport (100% x 100%)
        //   0.58 -> 0.76: ABOUT ME heading, bio copy, GitHub & Email me buttons reveal
        //   0.76 -> 1.00: Full completed About Me slide holds cleanly on screen
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outer,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
          onUpdate: () => applyRect(rect),
        })

        // Phase 1 (0 -> 0.34)
        tl.to(
          rect,
          {
            top: 21,
            right: 25,
            bottom: 21,
            left: 25,
            radius: 16,
            borderOpacity: 1,
            duration: 0.34,
            ease: 'power2.inOut',
            onUpdate: () => applyRect(rect),
          },
          0
        )
          .to(wordLeft, { x: '-38vw', duration: 0.34, ease: 'power2.inOut' }, 0)
          .to(wordRight, { x: '38vw', duration: 0.34, ease: 'power2.inOut' }, 0)
          .to(
            figure,
            { opacity: 1, y: 0, scale: 0.9, duration: 0.2, ease: 'power2.out' },
            0.12
          )
          .to(spotlight, { opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.1)
          // Phase 2 (0.34 -> 0.62)
          .to(
            rect,
            {
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              radius: 0,
              borderOpacity: 0,
              duration: 0.28,
              ease: 'power2.inOut',
              onUpdate: () => applyRect(rect),
            },
            0.34
          )
          .to(
            wordLeft,
            { x: '-64vw', opacity: 0, duration: 0.2, ease: 'power2.in' },
            0.36
          )
          .to(
            wordRight,
            { x: '64vw', opacity: 0, duration: 0.2, ease: 'power2.in' },
            0.36
          )
          .to(figure, { scale: 1, duration: 0.26, ease: 'power2.out' }, 0.36)
          // Phase 3 (0.58 -> 0.76)
          .to(topMeta, { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.58)
          .to(
            bottomContent,
            { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
            0.6
          )
          // Phase 4 (0.76 -> 1.00): Generous hold on the fully opened About Me slide
          .to({}, { duration: 0.22 }, 0.78)
      })

      mm.add('(max-width: 720px)', () => {
        const rect = {
          top: 28,
          right: 17,
          bottom: 28,
          left: 17,
          radius: 14,
          borderOpacity: 1,
        }
        applyRect(rect)

        gsap.set(wordLeft, { x: 0, opacity: 1 })
        gsap.set(wordRight, { x: 0, opacity: 1 })
        gsap.set(splitWrap, { opacity: 1 })
        gsap.set(spotlight, { opacity: 0.72 })
        gsap.set(figure, { opacity: 0, y: 8, scale: 0.78 })
        gsap.set(topMeta, { opacity: 0, y: -10 })
        gsap.set(bottomContent, { opacity: 0, y: 20 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outer,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
          onUpdate: () => applyRect(rect),
        })

        tl.to(
          rect,
          {
            top: 20,
            right: 6,
            bottom: 20,
            left: 6,
            radius: 14,
            borderOpacity: 1,
            duration: 0.32,
            ease: 'power2.inOut',
            onUpdate: () => applyRect(rect),
          },
          0
        )
          .to(wordLeft, { x: '-44vw', opacity: 0.5, duration: 0.32, ease: 'power2.inOut' }, 0)
          .to(wordRight, { x: '44vw', opacity: 0.5, duration: 0.32, ease: 'power2.inOut' }, 0)
          .to(figure, { opacity: 1, y: 0, scale: 0.92, duration: 0.2 }, 0.12)
          .to(spotlight, { opacity: 1, duration: 0.2 }, 0.12)
          .to(
            rect,
            {
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              radius: 0,
              borderOpacity: 0,
              duration: 0.28,
              ease: 'power2.inOut',
              onUpdate: () => applyRect(rect),
            },
            0.32
          )
          .to([wordLeft, wordRight], { opacity: 0, duration: 0.16 }, 0.36)
          .to(figure, { scale: 1, duration: 0.24 }, 0.34)
          .to(topMeta, { opacity: 1, y: 0, duration: 0.16 }, 0.58)
          .to(bottomContent, { opacity: 1, y: 0, duration: 0.18 }, 0.6)
          .to({}, { duration: 0.22 }, 0.78)
      })

      return () => mm.revert()
    }, outer)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={outerRef} id="about" className="about-scroll-track">
      <section className="about-section" aria-label="About Me">
        {/* Monochrome Van Gogh Starry Night painting with slow ambient drift */}
        <div className="about-sky-backdrop" aria-hidden="true">
          <img
            src={starrySkyImg}
            alt=""
            className="about-sky-img is-drifting"
            draggable="false"
          />
          <div className="about-sky-vignette" />
        </div>

        {/* Full-bleed dark card symmetrically clipped from centered square -> rectangle -> full screen */}
        <div ref={cardRef} className="about-card">
          {/* Volumetric diagonal white cone of light from top right */}
          <div ref={spotlightRef} className="about-spotlight" aria-hidden="true">
            <div className="about-beam-outer" />
            <div className="about-beam-core" />
            <div className="about-beam-haze" />
          </div>

          {/* Small glowing arching figure inside the light cone */}
          <div ref={figureRef} className="about-figure-wrap" aria-hidden="true">
            <svg
              className="about-figure-svg"
              viewBox="0 0 180 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <filter id="figure-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" result="b1" />
                  <feGaussianBlur stdDeviation="11" result="b2" />
                  <feMerge>
                    <feMergeNode in="b2" />
                    <feMergeNode in="b1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g filter="url(#figure-glow)" fill="#ffffff">
                <circle cx="48" cy="59" r="11.5" />
                <path d="M56 66 C69 47, 94 45, 108 61 C119 73, 125 90, 129 109 L111 112 C108 94, 100 79, 89 73 C77 67, 67 74, 59 83 Z" />
                <path d="M68 72 L57 104 C56 107, 58 109, 61 109 L65 106 L77 77 Z" />
                <path d="M77 73 L69 110 C68 113, 71 115, 74 114 L77 111 L87 76 Z" />
                <path d="M111 105 L120 144 L123 151 L138 153 C141 153, 142 150, 140 148 L128 144 L125 103 Z" />
                <path d="M100 104 L106 144 L109 152 L124 155 C127 155, 128 152, 126 150 L115 145 L112 103 Z" />
              </g>
            </svg>
          </div>

          {/* Top metadata revealed when card completely fills the viewport */}
          <div ref={topMetaRef} className="about-card-top">
            <span className="about-card-eyebrow">B.Tech &middot; CSE (Data Science)</span>
            <span className="about-card-location">Based in India &middot; VCET</span>
          </div>

          {/* Bottom copy & pill buttons revealed when card completely fills the viewport */}
          <div ref={bottomContentRef} className="about-card-bottom">
            <div className="about-copy-block">
              <h2 className="about-heading">ABOUT ME</h2>
              <p className="about-copy">{ABOUT_COPY}</p>
            </div>

            <div className="about-actions">
              <a
                href="https://github.com/khushal1927"
                target="_blank"
                rel="noopener noreferrer"
                className="about-btn about-btn-solid"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="mailto:khushalpatil9c@gmail.com"
                className="about-btn about-btn-outline"
              >
                Email me
              </a>
            </div>
          </div>
        </div>

        {/* Crisp thin rounded border frame mirroring the card's exact symmetric bounds */}
        <div ref={frameRef} className="about-card-frame" aria-hidden="true" />

        {/* Stacked two-line "ABOUT / ME" centered on the square, parting left & right */}
        <div ref={splitWrapRef} className="about-split-wrap" aria-hidden="true">
          <span ref={wordLeftRef} className="about-split-word about-split-top">
            ABOUT
          </span>
          <span ref={wordRightRef} className="about-split-word about-split-bottom">
            ME
          </span>
        </div>
      </section>
    </div>
  )
}
