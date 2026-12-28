"use client"

import { useStill } from "./still"
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import Scene, { CROP_CENTER_X, CROP_GUEST_X, CROP_W, SCENE_W } from "./scene"
import { Caption, HookCard, SafeZones } from "./overlays"
import { useRamp } from "./ramp"

const steps = [
  { t: "Find the person talking", d: "The raw file is wide. A centre crop lands on the wall between two people, so the window follows whoever is speaking." },
  { t: "Keep clear of the buttons", d: "The top, bottom and right edge of a Short sit under the app's own buttons and text. Faces and words stay inside the clear area." },
  { t: "Lead with the hook", d: "The strongest line goes on screen first, and captions land word by word for people watching with the sound off." },
]

/*
  Pinned sequence. Scrolling drives one 16:9 frame through the three edits,
  in order, with the explanation changing beside it.
*/
export default function Reframe() {
  const ref = useRef<HTMLElement>(null)
  const still = useStill()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const [raw, setStep] = useState(0)
  const step = still ? 2 : raw
  useMotionValueEvent(p, "change", (v) => !still && setStep(v < 0.36 ? 0 : v < 0.66 ? 1 : 2))

  const left = useTransform(p, [0.05, 0.3], [(CROP_CENTER_X / SCENE_W) * 100, (CROP_GUEST_X / SCENE_W) * 100])
  const leftPct = useTransform(left, (v) => `${v}%`)
  const dim = useTransform(p, [0.05, 0.3, 0.85, 1], [0.35, 0.6, 0.6, 0.92])
  const shadow = useTransform(dim, (a) => `0 0 0 9999px rgba(10,11,15,${a})`)
  const zones = useRamp(p, 0.38, 0.5)
  const hook = useRamp(p, 0.68, 0.76)
  const hookY = useRamp(p, 0.68, 0.76, -14, 0)
  const cap = useRamp(p, 0.76, 0.86)
  const capS = useRamp(p, 0.76, 0.86, 0.88, 1)

  return (
    <section ref={ref} id="reframe" className={`relative scroll-mt-16 ${still ? "" : "h-[340svh]"}`}>
      <div className={`${still ? "py-24" : "sticky top-0 flex h-svh items-center"} overflow-hidden`}>
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <div className="relative aspect-video w-full overflow-hidden rounded-[clamp(10px,1.4vw,20px)] border border-line">
            <Scene className="h-full w-full" />
            <motion.div
              className="absolute inset-y-0 rounded-[6px] border-2 border-spark [container-type:inline-size]"
              style={still ? { left: `${(CROP_GUEST_X / SCENE_W) * 100}%`, width: `${(CROP_W / SCENE_W) * 100}%`, boxShadow: "0 0 0 9999px rgba(10,11,15,.9)" } : { left: leftPct, width: `${(CROP_W / SCENE_W) * 100}%`, boxShadow: shadow }}
            >
              <motion.div style={{ opacity: still ? 1 : zones }} className="absolute inset-0"><SafeZones /></motion.div>
              <motion.div style={still ? undefined : { opacity: hook, y: hookY }} className="absolute inset-0"><HookCard text="The one mistake" /></motion.div>
              <motion.div style={still ? undefined : { opacity: cap, scale: capS }} className="absolute inset-0"><Caption words={["most", "people", "never", "notice", "this"]} hot={2} /></motion.div>
            </motion.div>
          </div>

          <div>
            <h2 className="font-display text-big font-extrabold">From wide to Short</h2>
            <ol className="mt-8 space-y-2">
              {steps.map((s, i) => (
                <li key={s.t} className="relative border-l-2 py-3 pl-5 transition-colors duration-500" style={{ borderColor: i === step ? "#FF9E3D" : "#2B2F3B" }}>
                  <p className={`font-display text-mid font-bold transition-colors duration-500 ${i === step ? "text-paper" : "text-mute/60"}`}>{s.t}</p>
                  <motion.p
                    initial={false}
                    animate={{ height: i === step ? "auto" : 0, opacity: i === step ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden text-[16px] leading-relaxed text-mute"
                  >
                    <span className="block pt-2">{s.d}</span>
                  </motion.p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
