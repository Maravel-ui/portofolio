"use client"

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion"
import { useState } from "react"

const left = [
  { href: "#work", label: "Work" },
  { href: "#reframe", label: "Reframe" },
]
const right = [
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
]

/* Name centred, links balanced either side. Slides away while reading down,
   returns on the way up. A spark playhead along the top tracks the page. */
export default function Header() {
  const { scrollY, scrollYProgress } = useScroll()
  const [hidden, setHidden] = useState(false)
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 240)
  })

  const link = "text-[15px] font-medium text-mute transition-colors hover:text-paper"

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/90 backdrop-blur-md"
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center" aria-label="Main">
        <div className="hidden gap-8 md:flex">
          {left.map((l) => (
            <a key={l.href} href={l.href} className={link}>{l.label}</a>
          ))}
        </div>
        <a href="#top" rel="home" className="col-start-1 flex items-center gap-2.5 justify-self-start font-display text-[17px] font-extrabold md:col-start-2 md:justify-self-center">
          <img src="/assets/logo-mark.png" alt="" width={32} height={32} />
          Pace Pills
        </a>
        <div className="col-start-3 flex justify-end gap-8">
          {right.map((l, i) => (
            <a key={l.href} href={l.href} className={`${link} ${i === 0 ? "hidden md:inline" : ""}`}>{l.label}</a>
          ))}
        </div>
      </nav>
      <motion.div className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-spark" style={{ scaleX: bar }} />
    </motion.header>
  )
}
