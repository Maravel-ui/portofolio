import { services } from "@/content/site"
import Grow from "./grow"
import Reveal, { Words } from "./reveal"

/* The only purple surface on the site: three ways to work together, each on a deeper panel. */
export default function Services() {
  return (
    <Grow id="services" className="bg-purple py-24 text-white md:py-32">
      <div className="wrap">
        <Words text="Three ways to work together" className="max-w-[16ch] font-display text-big font-extrabold" />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1} className="flex flex-col rounded-[22px] border border-white/[.18] bg-[#5B21B6] p-7 md:p-8">
              <p className="font-display text-[15px] font-bold">{s.name}</p>
              <p className="mt-1 text-[14px] text-white/70">{s.who}</p>
              <h3 className="mt-5 font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-extrabold leading-[1.1] tracking-tight">{s.offer}</h3>
              <ul className="mt-6 space-y-3.5 text-[16px] leading-snug">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[9px] h-[3px] w-3.5 shrink-0 bg-spark" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`btn mt-auto self-start ${i === 0 ? "btn-hot" : "bg-white text-purple hover:bg-paper"}`} style={{ marginTop: "2.25rem" }}>{s.cta}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </Grow>
  )
}
