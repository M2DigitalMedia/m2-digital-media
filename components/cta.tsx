"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion"
import { ArrowRight, Check, PhoneCall, Target } from "lucide-react"
import Link from "next/link"

const trustIndicators = [
  ["500+", "Clients"],
  ["700+", "Projects"],
  ["10+", "Countries"],
  ["98%", "Satisfaction"],
]

const strategyItems = [
  "Website Audit",
  "Growth Roadmap",
  "Conversion Analysis",
  "Marketing Recommendations",
]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

export function CTA() {
  const reduceMotion = useReducedMotion()
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <LazyMotion features={domAnimation}>
      <section id="cta" className="theme-bg relative overflow-hidden bg-[#02474f] py-14 md:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(255,151,2,0.22),transparent_26%),radial-gradient(circle_at_86%_22%,rgba(255,255,255,0.1),transparent_28%),linear-gradient(135deg,#02474f,#013840)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:54px_54px] opacity-35" />
        <m.div
          className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#ff9702]/18 blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, -14, 0], y: [0, 12, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <m.div
          className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-white/10 blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, 16, 0], y: [0, -10, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
          <m.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={transition}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#ff9702] backdrop-blur-xl">
              <Target className="h-4 w-4" />
              Growth starts here
            </div>
            <h2 className="font-['XSpace',var(--font-poppins),sans-serif] text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Ready To Scale Your Business?
            </h2>
            <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-white/78 lg:text-lg">
              Stop losing customers to outdated websites and ineffective marketing. Let&apos;s build a growth system designed to generate more leads, sales and revenue.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {trustIndicators.map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                  <div className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#ff9702]">{value}</div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-white/64">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
              <Link href="/get-a-quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff9702] px-7 py-3.5 text-sm font-black text-[#02474f] shadow-lg shadow-[#ff9702]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e68600] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff9702]/30">
                <PhoneCall className="h-4 w-4" /> Get A Free Strategy Call
              </Link>
              <Link href="/our-work" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:border-[#ff9702]/45 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20">
                View Our Work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </m.div>

          <m.div
            className="rounded-[28px] border border-white/14 bg-white/[0.095] p-5 shadow-2xl shadow-black/25 backdrop-blur-2xl sm:p-7"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...transition, delay: 0.08 }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#ff9702]">Free Strategy Session</p>
                <h3 className="mt-2 font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-white sm:text-3xl">
                  Build your next growth move
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff9702] text-[#02474f]">
                <Target className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {strategyItems.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff9702] text-[#02474f]">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-black text-white">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-white p-5 text-[#02474f] shadow-xl shadow-black/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ff9702]">Consultation</p>
                  <p className="mt-1 font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black">30 Minute</p>
                </div>
                <Link href="/get-a-quote" className="inline-flex items-center gap-2 rounded-full bg-[#02474f] px-4 py-2.5 text-xs font-black text-white transition-all duration-300 hover:bg-[#013840] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#02474f]/20">
                  Book Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  )
}
