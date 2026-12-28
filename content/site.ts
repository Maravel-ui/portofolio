/*
  Every word and link on the page lives here, so the owner can update
  contact details without touching components.
*/
export const site = {
  name: "Pace Pills",
  person: "Victor",
  url: "https://portofolio-maravel.vercel.app", // change if a custom domain is added
  title: "Pace Pills · Short-form people finish watching",
  description:
    "Victor runs Pace Pills, a bite-sized tech tips channel, and edits high-retention Shorts, Reels and TikToks for creators, founders and brands.",
}

export const contact = [
  { label: "WhatsApp", handle: "+234 905 928 8541", href: "https://wa.me/2349059288541" },
  { label: "Email", handle: "paceclipsmedia@gmail.com", href: "mailto:paceclipsmedia@gmail.com" },
  { label: "YouTube", handle: "@pacepills", href: "https://www.youtube.com/@pacepills" },
  { label: "Facebook", handle: "Pace Pills", href: "https://www.facebook.com/share/194LYxDaPf/" },
  { label: "X", handle: "@nutritious_sup", href: "https://x.com/nutritious_sup" },
]

/* Placeholder cover designs: swap for real thumbnails in public/assets/covers. */
export const covers = [
  { src: "/assets/covers/cover-01.svg", title: "Laptop dying fast?" },
  { src: "/assets/covers/cover-02.svg", title: "Hidden Mac shortcut" },
  { src: "/assets/covers/cover-03.svg", title: "Windows speed fix" },
  { src: "/assets/covers/cover-04.svg", title: "Android storage full?" },
  { src: "/assets/covers/cover-05.svg", title: "Chrome eating your RAM" },
]

export const anchors = [
  {
    at: 0,
    name: "Hook",
    line: "Your laptop battery is lying to you.",
    why: "The problem or the payoff, said in the first line, before anyone decides to swipe.",
  },
  {
    at: 9,
    name: "Re-hook",
    line: "But the setting that fixes it isn't in Battery.",
    why: "A twist around nine seconds, right where attention usually starts to slip.",
  },
  {
    at: 20,
    name: "Open loop",
    line: "The last one is the one nobody turns off.",
    why: "Promise something still to come, so the viewer stays for the end.",
  },
]

export const standards = [
  { k: "Canvas", v: "1080 × 1920", note: "Safe-zone layout: nothing important under the app's buttons or captions.", viz: "canvas" },
  { k: "Type", v: "Montserrat ExtraBold", note: "One typeface and a clear order of sizes, readable in a glance.", viz: "type" },
  { k: "Loudness", v: "−14 LUFS", note: "Studio-level audio, matched to what the platforms expect.", viz: "meter" },
  { k: "Motion", v: "CapCut Desktop keyframes", note: "Zooms, captions and callouts placed by hand, frame by frame.", viz: "curve" },
  { k: "Master", v: "Lossless 1080p", note: "Full quality from import to export, compressed only once.", viz: "master" },
] as const

export const services = [
  {
    name: "High-retention short-form editing",
    who: "For creators, founders and brands",
    offer: "Scroll-stopping Shorts and Reels from any footage",
    items: [
      "Talking-head, YouTube, business or lifestyle footage, cut for retention",
      "A visual hook at 0:00, tight pacing and keyframed motion",
      "9:16 safe-zone framing with bold Montserrat ExtraBold captions",
      "Audio levelled to −14 LUFS, and a fast turnaround",
    ],
    cta: "Book an edit",
  },
  {
    name: "Podcast and long-form repurposing",
    who: "For podcasters and educators",
    offer: "Two custom Shorts from every full episode",
    items: [
      "The strongest moments pulled from your raw 16:9 episode",
      "Vertical framing that follows the speaker and clears the app's buttons",
      "Word-by-word captions, backdrops and punch-in zooms",
      "Ready-to-post 1080p files, delivered on schedule",
    ],
    cta: "Send me an episode",
  },
  {
    name: "Native tech tutorials",
    who: "Pace Pills brand collaborations",
    offer: "25-second faceless walkthroughs",
    items: [
      "A screen-led walkthrough of your app, software or AI tool",
      "Made for Mac, Windows and Android users",
      "Scripted with my 3-anchor retention method, not a boring ad",
      "Published on YouTube Shorts, Facebook Reels and X",
    ],
    cta: "Pitch a tutorial",
  },
]
