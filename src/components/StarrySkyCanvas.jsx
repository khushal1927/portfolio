import { useEffect, useRef } from 'react'

export default function StarrySkyCanvas({ reducedMotion }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let phase = 0

    // Seeded deterministic PRNG for consistent Van Gogh swirls & stars
    let seed = 1927
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    const swirls = [
      { cx: 0.22, cy: 0.28, r: 0.14, turns: 2.8, count: 44, speed: 0.18 },
      { cx: 0.56, cy: 0.22, r: 0.18, turns: 3.2, count: 58, speed: -0.14 },
      { cx: 0.82, cy: 0.34, r: 0.13, turns: 2.5, count: 40, speed: 0.2 },
      { cx: 0.38, cy: 0.48, r: 0.15, turns: 2.4, count: 42, speed: -0.16 },
      { cx: 0.72, cy: 0.56, r: 0.11, turns: 2.2, count: 32, speed: 0.22 },
    ]

    const stars = Array.from({ length: 130 }, () => ({
      x: rand(),
      y: rand() * 0.78,
      r: 0.6 + rand() * 1.9,
      a: 0.25 + rand() * 0.65,
      twinkle: rand() * Math.PI * 2,
      speed: 0.6 + rand() * 1.6,
    }))

    // Flowing horizontal brushstroke ribbons across the sky
    const ribbons = Array.from({ length: 34 }, (_, i) => ({
      y: 0.06 + (i / 34) * 0.74,
      amp: 12 + rand() * 26,
      freq: 1.4 + rand() * 2.2,
      offset: rand() * Math.PI * 2,
      len: 36 + rand() * 54,
      alpha: 0.05 + rand() * 0.11,
      thick: 1.2 + rand() * 2.4,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawCastle = () => {
      const baseY = height
      ctx.save()
      ctx.fillStyle = '#050608'

      // Rolling hill horizon
      ctx.beginPath()
      ctx.moveTo(0, baseY)
      ctx.lineTo(0, height * 0.87)
      ctx.quadraticCurveTo(width * 0.18, height * 0.82, width * 0.34, height * 0.86)
      ctx.quadraticCurveTo(width * 0.5, height * 0.81, width * 0.68, height * 0.865)
      ctx.quadraticCurveTo(width * 0.84, height * 0.82, width, height * 0.88)
      ctx.lineTo(width, baseY)
      ctx.closePath()
      ctx.fill()

      // Faint gothic castle silhouette center-bottom
      const cx = width * 0.5
      const cy = height * 0.84
      const s = Math.min(width / 1200, 1.05)

      ctx.fillStyle = '#030406'
      // Main keep
      ctx.fillRect(cx - 56 * s, cy - 52 * s, 112 * s, 90 * s)
      // Left tower + spire
      ctx.fillRect(cx - 88 * s, cy - 78 * s, 36 * s, 116 * s)
      ctx.beginPath()
      ctx.moveTo(cx - 94 * s, cy - 78 * s)
      ctx.lineTo(cx - 70 * s, cy - 128 * s)
      ctx.lineTo(cx - 46 * s, cy - 78 * s)
      ctx.closePath()
      ctx.fill()
      // Right tower + spire
      ctx.fillRect(cx + 52 * s, cy - 72 * s, 34 * s, 110 * s)
      ctx.beginPath()
      ctx.moveTo(cx + 46 * s, cy - 72 * s)
      ctx.lineTo(cx + 69 * s, cy - 118 * s)
      ctx.lineTo(cx + 92 * s, cy - 72 * s)
      ctx.closePath()
      ctx.fill()
      // Tall center spire
      ctx.fillRect(cx - 22 * s, cy - 92 * s, 44 * s, 60 * s)
      ctx.beginPath()
      ctx.moveTo(cx - 28 * s, cy - 92 * s)
      ctx.lineTo(cx, cy - 156 * s)
      ctx.lineTo(cx + 28 * s, cy - 92 * s)
      ctx.closePath()
      ctx.fill()

      // Outer turrets
      ctx.fillRect(cx - 126 * s, cy - 42 * s, 42 * s, 80 * s)
      ctx.fillRect(cx + 84 * s, cy - 38 * s, 44 * s, 76 * s)

      // Subtle rim glow behind castle so its silhouette reads cleanly
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(cx - 70 * s, cy - 128 * s)
      ctx.lineTo(cx - 94 * s, cy - 78 * s)
      ctx.moveTo(cx, cy - 156 * s)
      ctx.lineTo(cx + 28 * s, cy - 92 * s)
      ctx.stroke()

      // Tiny faint warm-white castle windows
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)'
      const winCoords = [
        [-72, -56], [-10, -68], [6, -68], [67, -48],
        [-28, -28], [0, -28], [24, -28],
      ]
      for (const [wx, wy] of winCoords) {
        ctx.fillRect(cx + wx * s, cy + wy * s, 3.5 * s, 7 * s)
      }

      ctx.restore()
    }

    const render = () => {
      // Base moody night gradient in B&W
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height)
      bgGrad.addColorStop(0, '#07080b')
      bgGrad.addColorStop(0.55, '#111318')
      bgGrad.addColorStop(1, '#090a0d')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      // Faint lunar halo in upper right
      const moonGrad = ctx.createRadialGradient(
        width * 0.84,
        height * 0.18,
        8,
        width * 0.84,
        height * 0.18,
        Math.min(width, height) * 0.34
      )
      moonGrad.addColorStop(0, 'rgba(235, 235, 230, 0.22)')
      moonGrad.addColorStop(0.25, 'rgba(180, 180, 178, 0.09)')
      moonGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = moonGrad
      ctx.fillRect(0, 0, width, height)

      // Sweeping Van Gogh brushstroke ribbons
      ctx.lineCap = 'round'
      for (const rb of ribbons) {
        const y0 = rb.y * height
        const drift = phase * 18
        for (let x = -40; x < width + 60; x += 64) {
          const xx = x + (drift % 64)
          const wave = Math.sin((xx / width) * Math.PI * 2 * rb.freq + rb.offset + phase * 0.35) * rb.amp
          const slope = Math.cos((xx / width) * Math.PI * 2 * rb.freq + rb.offset + phase * 0.35) * 0.22
          ctx.strokeStyle = `rgba(225, 226, 222, ${rb.alpha})`
          ctx.lineWidth = rb.thick
          ctx.beginPath()
          ctx.moveTo(xx, y0 + wave)
          ctx.quadraticCurveTo(
            xx + rb.len * 0.5,
            y0 + wave + slope * 28,
            xx + rb.len,
            y0 + wave + slope * 14
          )
          ctx.stroke()
        }
      }

      // Concentric swirling vortex brushstrokes
      const minDim = Math.min(width, height)
      for (const sw of swirls) {
        const cx = sw.cx * width
        const cy = sw.cy * height
        const maxR = sw.r * minDim
        const rot = phase * sw.speed

        for (let i = 0; i < sw.count; i++) {
          const t = i / sw.count
          const angle = t * Math.PI * 2 * sw.turns + rot
          const radius = maxR * (0.14 + t * 0.86)
          const arcLen = 0.22 + (1 - t) * 0.26
          const shade = Math.floor(175 + (1 - t) * 70)
          const alpha = 0.08 + (1 - t) * 0.16

          ctx.strokeStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`
          ctx.lineWidth = 1.1 + (1 - t) * 2.2
          ctx.beginPath()
          ctx.arc(cx, cy, radius, angle, angle + arcLen)
          ctx.stroke()
        }
      }

      // Twinkling stars
      for (const st of stars) {
        const twinkle = reducedMotion
          ? 1
          : 0.6 + 0.4 * Math.sin(phase * st.speed + st.twinkle)
        ctx.fillStyle = `rgba(248, 248, 244, ${(st.a * twinkle).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(st.x * width, st.y * height, st.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Castle & rolling hills silhouette at bottom
      drawCastle()

      // Soft vignette to keep edges deep & focused on card
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.46,
        minDim * 0.2,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      )
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)')
      vig.addColorStop(1, 'rgba(0, 0, 0, 0.55)')
      ctx.fillStyle = vig
      ctx.fillRect(0, 0, width, height)
    }

    resize()
    render()

    if (!reducedMotion) {
      let last = performance.now()
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        phase += dt * 0.65
        render()
        rafId = requestAnimationFrame(tick)
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="about-sky-canvas"
      aria-hidden="true"
    />
  )
}
