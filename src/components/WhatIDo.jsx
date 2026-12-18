import { useRef, useState } from 'react'

const ITEMS = [
  {
    id: 'frontend',
    number: '1',
    title: 'Frontend development',
    description:
      'Responsive, animated interfaces built with HTML, CSS and JavaScript.',
    meta: 'HTML · CSS · JavaScript · React · GSAP',
  },
  {
    id: 'problem-solving',
    number: '2',
    title: 'Problem solving',
    description: 'Data structures and algorithms in Java and Python.',
    meta: 'DSA · Java · Python · Algorithms',
  },
  {
    id: 'ai-applications',
    number: '3',
    title: 'AI applications',
    description:
      'Voice agents and chatbots that handle real conversations.',
    meta: 'Voice AI · Chatbots · Automation',
  },
]

export default function WhatIDo() {
  // Default open item 3 to mirror the dark expanded bottom panel in the reference screenshot
  const [openIndex, setOpenIndex] = useState(2)
  const triggerRefs = useRef([])

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  const handleKeyDown = (e, idx) => {
    const count = ITEMS.length
    let target = -1

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      target = (idx + 1) % count
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      target = (idx - 1 + count) % count
    } else if (e.key === 'Home') {
      e.preventDefault()
      target = 0
    } else if (e.key === 'End') {
      e.preventDefault()
      target = count - 1
    }

    if (target !== -1) {
      triggerRefs.current[target]?.focus()
    }
  }

  return (
    <section
      id="what-i-do"
      className="wid-section"
      aria-labelledby="what-i-do-heading"
    >
      <div className="wid-inner">
        <header className="wid-header">
          <h2 id="what-i-do-heading" className="wid-heading">
            WHAT I DO
          </h2>
          <p className="wid-subtitle">
            Building responsive web interfaces, strong algorithmic foundations,
            and conversational AI applications.
          </p>
        </header>

        <div className="wid-accordion" role="list">
          {ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            const triggerId = `wid-trigger-${item.id}`
            const panelId = `wid-panel-${item.id}`

            return (
              <div
                key={item.id}
                role="listitem"
                className={`wid-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el
                  }}
                  id={triggerId}
                  type="button"
                  className="wid-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="wid-number" aria-hidden="true">
                    {item.number}
                  </span>
                  <span className="wid-title">{item.title}</span>
                  <span className="wid-chevron" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 5.25L7 9.25L11 5.25"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="wid-panel"
                  aria-hidden={!isOpen}
                >
                  <div className="wid-panel-inner">
                    <p className="wid-description">{item.description}</p>
                    <div className="wid-panel-foot">
                      <span className="wid-meta">{item.meta}</span>
                      <a
                        href="mailto:khushalpatil9c@gmail.com"
                        className="wid-inquire"
                        tabIndex={isOpen ? 0 : -1}
                      >
                        Get in touch <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
