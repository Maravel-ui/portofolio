"use client"

import { useStill } from "./still"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import Scene, { CROP_CENTER_X, CROP_GUEST_X, CROP_W, SCENE_W, cropView } from "./scene"
import { Caption, HookCard, Phone } from "./overlays"
import { Words } from "./reveal"
import { useRamp } from "./ramp"

const ease = [0.16, 1, 0.3, 1] as const
const pct = (n: number) => `${(n / SCENE_W) * 100}%`

/*
  Opening diptych: the raw 16:9 recording and the finished 9:16 Short, at the
  same height, meeting at one seam. The crop window slides from a lazy centre
  crop (an empty sign between two people) to the guest, and the Short updates
  to match. Title sits under the join.
*/
export default function Hero() {
  const still = useStill()
  const [phase, setPhase] = useState<0 | 1 | 2>(0)
  const [run, setRun] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const wideY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 50])
  const fade = useRamp(scrollYProgress, 0, 0.85, 1, 0.2)

  useEffect(() => {
    if (still) return setPhase(2)
    setPhase(0)
    const a = setTimeout(() => setPhase(1), 1300)
    const b = setTimeout(() => setPhase(2), 2500)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [run, still])

  const x = phase === 0 ? CROP_CENTER_X : CROP_GUEST_X

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-32">
      <motion.div style={{ opacity: fade }} className="wrap">
        {/* frames: equal height, one seam */}
        <div className="flex items-start justify-center gap-3 [--h:calc((100vw-2.5rem-0.75rem)/2.34)] sm:[--h:calc((100vw-4rem-0.75rem)/2.34)] lg:[--h:min(50svh,440px)]">
          <motion.figure style={{ y: wideY }} className="relative m-0 h-[var(--h)] w-[calc(var(--h)*16/9)] shrink-0">
            <div className="relative h-full w-full overflow-hidden rounded-[clamp(8px,1.4vw,18px)] border border-line">
              <Scene className="h-full w-full" />
              <motion.div
                className="absolute inset-y-0 rounded-[6px] border-2 border-spark shadow-[0_0_0_9999px_rgba(10,11,15,.58)]"
                style={{ width: pct(CROP_W) }}
                initial={false}
                animate={{ left: pct(x) }}
                transition={{ duration: still ? 0 : 1.1, ease }}
              />
              <motion.span
                key={phase === 0 ? "c" : "r"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-[4%] rounded-full bg-ink px-2.5 py-1 font-display text-[clamp(9px,1vw,12px)] font-bold text-paper"
                style={{ left: `calc(${pct(x)} + 2%)` }}
              >
                {phase === 0 ? "Centre crop" : "Reframed on the speaker"}
              </motion.span>
            </div>
            <figcaption className="mt-3 hidden text-[13px] text-mute sm:block">Raw recording, 16:9</figcaption>
          </motion.figure>

          <motion.figure style={{ y: phoneY }} className="m-0 shrink-0">
            <Phone className="h-[var(--h)] w-auto">
              <AnimatePresence initial={false}>
                <motion.div
                  key={phase === 2 ? "guest" : "centre"}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                >
                  <Scene className="h-full w-full" view={cropView(phase === 2 ? CROP_GUEST_X : CROP_CENTER_X)} />
                </motion.div>
              </AnimatePresence>
              <AnimatePresence>
                {phase === 2 && (
                  <motion.div key={`t${run}`} className="absolute inset-0" initial="a" animate="b" exit={{ opacity: 0 }}>
                    <motion.div variants={{ a: { opacity: 0, y: -12 }, b: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease }}>
                      <HookCard text="The one mistake" />
                    </motion.div>
                    <motion.div variants={{ a: { opacity: 0, scale: 0.9 }, b: { opacity: 1, scale: 1 } }} transition={{ duration: 0.4, delay: 0.35, ease }}>
                      <Caption words={["most", "people", "never", "notice", "this"]} hot={2} />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Phone>
            <figcaption className="mt-3 hidden text-[13px] text-mute sm:block">The Short, 9:16</figcaption>
          </motion.figure>
        </div>

        {/* words under the join */}
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-[1.36fr_1fr] md:gap-0">
          <Words as="h1" text="Short-form people finish watching." className="font-display text-mega font-extrabold md:border-r md:border-line md:pr-8 md:text-right" />
          <motion.div
            className="md:pl-8"
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
          >
            <p className="max-w-read text-[17px] leading-relaxed text-mute md:text-lg">
              I&apos;m Victor. I run Pace Pills, a bite-sized tech tips channel, and I edit high-retention YouTube Shorts, Reels and TikToks for creators, founders and brands who want every second to hold attention.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn btn-hot">Work with me</a>
              <a href="#work" className="btn btn-line">See the work</a>
              {!still && (
                <button type="button" onClick={() => setRun((r) => r + 1)} className="ml-1 text-sm font-medium text-mute underline decoration-line underline-offset-4 hover:text-paper">
                  Replay the reframe
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
