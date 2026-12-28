"use client"

import { useStill } from "./still"
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import { useRef } from "react"
import { covers } from "@/content/site"
import Reveal, { Words } from "./reveal"

/*
  Pace Pills as a deck of covers. They arrive stacked and fan out as the
  section scrolls past, so the reader deals the hand themselves.
*/
export default function Work() {
  const ref = useRef<HTMLElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  return (
    <section ref={ref} id="work" className="relative scroll-mt-16 overflow-x-clip py-24 md:py-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-10">
        <div>
          <div className="flex items-center gap-5">
            <img src="/assets/logo.png" alt="Pace Pills logo" width={96} height={96} className="h-[clamp(64px,8vw,96px)] w-auto" />
            <Words text="Pace Pills" className="font-display text-big font-extrabold" />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-read text-lg leading-relaxed text-mute">
              My own channel. Quick tech and laptop tips, one fix or one shortcut per video, made to be understood in a few seconds.
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-paper">
              On YouTube as <span className="font-semibold text-spark">@pacepills</span>, on Facebook as Pace Pills, and on X as <span className="font-semibold text-spark">@nutritious_sup</span>.
            </p>
          </Reveal>
        </div>

        <div className="relative mx-auto h-[min(62vw,440px)] w-full max-w-[640px]" aria-label="Pace Pills cover designs" role="list">
          {covers.map((c, i) => (
            <Card key={c.src} i={i} n={covers.length} p={p} still={!!still} src={c.src} title={c.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({ i, n, p, still, src, title }: { i: number; n: number; p: MotionValue<number>; still: boolean; src: string; title: string }) {
  const mid = (n - 1) / 2
  const off = i - mid
  const x = useTransform(p, [0.15, 1], ["0%", `${off * 62}%`])
  const rotate = useTransform(p, [0.15, 1], [off * 2, off * 7])
  const y = useTransform(p, [0.15, 1], [0, Math.abs(off) * 22])
  return (
    <motion.figure
      role="listitem"
      className="absolute left-1/2 top-0 m-0 ml-[calc(min(24vw,170px)/-2)] w-[min(24vw,170px)] origin-bottom"
      style={still ? { x: `${off * 62}%`, rotate: off * 7, y: Math.abs(off) * 22, zIndex: 10 - Math.abs(off) } : { x, rotate, y, zIndex: 10 - Math.abs(off) }}
      whileHover={{ y: -14, rotate: 0, zIndex: 20, transition: { duration: 0.3 } }}
    >
      <img src={src} alt={`Cover: ${title}`} width={1080} height={1920} className="block w-full rounded-[14px] border border-line shadow-[0_24px_40px_-18px_rgba(0,0,0,.8)]" />
    </motion.figure>
  )
}
