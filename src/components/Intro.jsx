import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'

function buildWobblyCirclePath(cx, cy, baseRadius, points = 320) {
  const coords = []
  for (let i = 0; i <= points; i++) {
    const t = (i / points) * Math.PI * 2
    // Asymmetrical organic wobbly outline matching the reference video
    const r =
      baseRadius +
      Math.sin(t * 9 + 0.4) * 14 +
      Math.cos(t * 6 - 0.8) * 9 +
      Math.sin(t * 13 + 1.2) * 4.5 +
      Math.cos(t * 3 + 0.5) * 6
    const x = cx + Math.cos(t) * r
    const y = cy + Math.sin(t) * r
    coords.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`)
  }
  return coords.join(' ') + ' Z'
}

export default function Intro({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null)
  const stageRef = useRef(null)
  const textRef = useRef(null)
  const pathRef = useRef(null)
  const glowPathRef = useRef(null)
  const sparkRef = useRef(null)
  const sparkTailRef = useRef(null)

  // Generous radius inside 600x600 viewBox so the line cleanly encircles KHUSHAL.
  const wobblyPath = useMemo(() => buildWobblyCirclePath(300, 300, 212, 320), [])

  useEffect(() => {
    const overlay = overlayRef.current
    const stage = stageRef.current
    const path = pathRef.current
    const glowPath = glowPathRef.current
    const spark = sparkRef.current
    const sparkTail = sparkTailRef.current
    const text = textRef.current

    if (!overlay || !stage || !path || !glowPath || !spark || !sparkTail || !text) {
      return
    }

    const totalLength = path.getTotalLength()
    const startPoint = path.getPointAtLength(0)

    // Initialize everything synchronously to its hidden starting state
    // so the ring can NEVER flash static on first paint.
    path.setAttribute('stroke-dasharray', `${totalLength}`)
    path.setAttribute('stroke-dashoffset', `${totalLength}`)
    glowPath.setAttribute('stroke-dasharray', `${totalLength}`)
    glowPath.setAttribute('stroke-dashoffset', `${totalLength}`)
    spark.setAttribute('cx', startPoint.x.toFixed(2))
    spark.setAttribute('cy', startPoint.y.toFixed(2))
    sparkTail.setAttribute('cx', startPoint.x.toFixed(2))
    sparkTail.setAttribute('cy', startPoint.y.toFixed(2))

    const progress = { value: 0 }

    const ctx = gsap.context(() => {
      gsap.set(stage, { scale: 1, opacity: 1, filter: 'blur(0px)' })
      gsap.set(overlay, { opacity: 1 })
      gsap.set(text, { opacity: 0, scale: 0.94, filter: 'blur(8px)' })
      gsap.set([spark, sparkTail], { opacity: 0, scale: 0.6, transformOrigin: 'center center' })

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.()
        },
      })

      // 1. Fade glowing "KHUSHAL." in on black screen
      tl.to(text, {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.7,
        ease: 'power3.out',
      })
        // 2. Ignite the single glowing point right near the "." (bottom-right)
        .to(
          [spark, sparkTail],
          {
            opacity: 1,
            scale: 1,
            duration: 0.25,
            ease: 'power2.out',
          },
          '+=0.15'
        )
        // 3. Draw the asymmetrical glowing ring from that point all the way around KHUSHAL.
        .to(progress, {
          value: 1,
          duration: 2.2,
          ease: 'power1.inOut',
          onUpdate: () => {
            const p = progress.value
            const offset = totalLength * (1 - p)
            path.setAttribute('stroke-dashoffset', offset.toFixed(2))
            glowPath.setAttribute('stroke-dashoffset', offset.toFixed(2))

            const pt = path.getPointAtLength(totalLength * p)
            const tailDist = Math.max(0, totalLength * p - 14)
            const tailPt = path.getPointAtLength(tailDist)

            spark.setAttribute('cx', pt.x.toFixed(2))
            spark.setAttribute('cy', pt.y.toFixed(2))
            sparkTail.setAttribute('cx', tailPt.x.toFixed(2))
            sparkTail.setAttribute('cy', tailPt.y.toFixed(2))
          },
        })
        // 4. Gently extinguish the spark as the ring closes around KHUSHAL.
        .to(
          [spark, sparkTail],
          {
            opacity: 0,
            scale: 0.4,
            duration: 0.28,
            ease: 'power2.in',
          },
          '-=0.14'
        )
        // 5. Smooth transition out into the Hero page (overlapping blur-to-sharp reveal)
        .add(() => {
          onRevealStart?.()
        }, '+=0.26')
        .to(
          stage,
          {
            scale: 1.07,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.78,
            ease: 'power3.inOut',
          },
          '<'
        )
        .to(
          overlay,
          {
            opacity: 0,
            duration: 0.9,
            ease: 'power3.inOut',
          },
          '<+0.06'
        )
    }, overlay)

    return () => ctx.revert()
  }, [onRevealStart, onComplete])

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      role="presentation"
      aria-hidden="true"
    >
      <div ref={stageRef} className="intro-stage">
        <svg
          className="intro-ring"
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="ring-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5.5" result="blur1" />
              <feGaussianBlur stdDeviation="13" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="spark-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="4.5" result="b1" />
              <feGaussianBlur stdDeviation="11" result="b2" />
              <feMerge>
                <feMergeNode in="b2" />
                <feMergeNode in="b1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Rotated so the drawing point starts at bottom-right (near the "."), matching the reference */}
          <g transform="rotate(38 300 300)">
            <path
              ref={glowPathRef}
              d={wobblyPath}
              stroke="rgba(255, 255, 255, 0.58)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1500"
              strokeDashoffset="1500"
              filter="url(#ring-glow)"
            />
            <path
              ref={pathRef}
              d={wobblyPath}
              stroke="#ffffff"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1500"
              strokeDashoffset="1500"
            />
            <circle
              ref={sparkTailRef}
              cx="512"
              cy="300"
              r="5.5"
              fill="rgba(255, 255, 255, 0.55)"
              filter="url(#spark-glow)"
              opacity="0"
            />
            <circle
              ref={sparkRef}
              cx="512"
              cy="300"
              r="3.8"
              fill="#ffffff"
              filter="url(#spark-glow)"
              opacity="0"
            />
          </g>
        </svg>

        <span ref={textRef} className="intro-wordmark">
          KHUSHAL.
        </span>
      </div>
    </div>
  )
}
