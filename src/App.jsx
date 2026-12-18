import { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Intro from './components/Intro'
import Hero from './components/Hero'
import About from './components/About'
import WhereIveBeen from './components/WhereIveBeen'
import FeaturedProjects from './components/FeaturedProjects'
import SkillsHexagon from './components/SkillsHexagon'
import WhatIDo from './components/WhatIDo'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const [heroReady, setHeroReady] = useState(false)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 150)

    return () => {
      window.clearTimeout(refreshTimer)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  const handleRevealStart = useCallback(() => {
    setHeroReady(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
    ScrollTrigger.refresh()
  }, [])

  return (
    <main className="app-shell">
      <Hero
        ready={heroReady || introDone}
        reducedMotion={reducedMotion}
      />
      <About />
      <WhereIveBeen />
      <FeaturedProjects />
      <SkillsHexagon />
      <WhatIDo />
      <Footer />
      {!introDone && (
        <Intro
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
    </main>
  )
}
