"use client"

import { useStill } from "./still"
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { anchors } from "@/content/site"
import { Phone } from "./overlays"

const LEN = 30
const fmt = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`

/*
  The 3-anchor script as a scrubber. Scrolling plays thirty seconds of a
  sample script; each anchor lights up when the playhead reaches it.
*/
export default function Anchors() {
  const ref = useRef<HTMLElement>(null)
  const still = useStill()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const [raw, setT] = useState(0)
  const t = still ? 20 : raw
  useMotionValueEvent(p, "change", (v) => !still && setT(Math.min(LEN, Math.max(0, ((v - 0.04) / 0.72) * LEN))))
  const head = useTransform(p, [0.04, 0.76], ["0%", "100%"])
  const active = [...anchors].reverse().find((a) => t >= a.at) ?? anchors[0]

  return (
    <section ref={ref} id="script" className={`relative ${still ? "" : "h-[300svh]"}`}>
      <div className={`${still ? "py-24" : "sticky top-0 flex h-svh items-center"} overflow-hidden`}>
        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-20">
            <div>
              <h2 className="font-display text-big font-extrabold">Three anchors in every script</h2>
              <p className="mt-4 max-w-read text-lg text-mute">Thirty seconds, three moments that decide whether people stay.</p>

              <p className="mt-10 font-display text-[clamp(4rem,11vw,9rem)] font-extrabold leading-none tabular-nums tracking-tight text-paper" aria-hidden>
                {fmt(t)}
              </p>

              <div className="relative mt-8 h-14">
                <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-line" />
                <motion.div className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-spark" style={{ width: still ? "66%" : head }} />
                {anchors.map((a) => {
                  const on = t >= a.at
                  return (
                    <div key={a.at} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${(a.at / LEN) * 100}%` }}>
                      <motion.span
                        className="block h-5 w-5 rounded-full border-[3px]"
                        animate={{ backgroundColor: on ? "#FF9E3D" : "#14161D", borderColor: on ? "#FF9E3D" : "#2B2F3B", scale: active.at === a.at ? 1.25 : 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <span className={`absolute top-8 whitespace-nowrap ${a.at === 0 ? "left-0" : "left-1/2 -translate-x-1/2"} font-display text-sm font-bold transition-colors ${on ? "text-paper" : "text-mute/60"}`}>
                        {fmt(a.at)} {a.name}
                      </span>
                    </div>
                  )
                })}
                <motion.span className="absolute top-1/2 h-9 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded bg-paper" style={{ left: still ? "66%" : head }} />
              </div>

              <div className="mt-16 min-h-[7.5rem] max-w-[46ch]">
                <motion.div key={active.at} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                  <p className="font-display text-mid font-bold">{active.name}</p>
                  <p className="mt-2 text-[17px] leading-relaxed text-mute">{active.why}</p>
                </motion.div>
              </div>
            </div>

            <figure className="m-0 hidden lg:block">
              <Phone className="w-[250px] bg-[#0E0F14]">
                <div className="absolute inset-x-[10%] top-[30%] h-[26%] rounded-md border-[6px] border-[#2B2F3B] bg-[#1F2230]">
                  <div className="m-[8%] h-[14%] w-1/2 rounded bg-[#3A3F52]" />
                  <div className="mx-[8%] h-[14%] w-3/4 rounded bg-[#3A3F52]" />
                  <div className="m-[8%] h-[14%] w-1/3 rounded bg-spark" />
                </div>
                <div className="absolute inset-x-[4%] top-[56%] h-[3%] rounded-b bg-[#2B2F3B]" />
                <AnimatePresence>
                  <motion.p
                    key={active.at}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-x-[8%] top-[66%] text-center font-display text-[17px] font-extrabold leading-tight text-white"
                  >
                    {active.line}
                  </motion.p>
                </AnimatePresence>
              </Phone>
              <figcaption className="mt-3 text-center text-[13px] text-mute">Sample script</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
