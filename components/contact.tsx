"use client"

import { motion } from "framer-motion"
import { contact, site } from "@/content/site"
import { Words } from "./reveal"

/* Big tap targets, one per channel. A spark bar sweeps in under the row you point at. */
export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 pb-16 pt-24 md:pt-36">
      <div className="wrap">
        <Words text="Got raw footage, an episode, or an app to grow?" className="max-w-[18ch] font-display text-big font-extrabold" />
        <p className="mt-5 max-w-read text-lg text-mute">Message me wherever is easiest. I reply to every inquiry within a few hours.</p>
        <ul className="mt-12 border-t border-line">
          {contact.map((c, i) => (
            <motion.li
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                className="group relative flex items-baseline justify-between gap-4 overflow-hidden border-b border-line py-6 md:py-7"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-spark transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden />
                <span className="relative font-display text-[clamp(1.6rem,4.4vw,3.4rem)] font-extrabold leading-none tracking-tight transition-[transform,color] duration-500 ease-out group-hover:translate-x-4 group-hover:text-ink">{c.label}</span>
                <span className="relative pr-1 text-[15px] text-mute transition-colors group-hover:text-ink md:text-lg">{c.handle}</span>
              </a>
            </motion.li>
          ))}
        </ul>
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 text-sm text-mute">
          <span className="flex items-center gap-2.5"><img src="/assets/logo-mark.png" alt="" width={28} height={28} /> © {new Date().getFullYear()} {site.name}</span>
          <a href="#top" className="hover:text-paper">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
