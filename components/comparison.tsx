"use client"

import { ArrowRight, Check, X } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import type { ReactNode } from "react"

const m2Benefits = [
  "100% In-House Experts, No Outsourcing",
  "Custom Strategies Tailored to Your Business Goals",
  "Transparent Communication & Timely Reporting",
  "Result-Oriented Approach with Proven Strategies",
  "Dedicated Account Manager for Every Project",
  "No Hidden Fees, No Surprises",
  "We Focus on Long-Term Growth & ROI",
]

const otherAgencies = [
  "Work Outsourced to Unknown Third Parties",
  "One Size Fits All Templates & Strategies",
  "Poor Communication & Irregular Updates",
  "Focus on Vanity Metrics, Not Real Results",
  "No Dedicated Person, You Deal with Many",
  "Hidden Charges & Extra Costs",
  "Short-Term Thinking, No Long-Term Support",
]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

function ShopifyMark() {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#95bf47]/20 bg-[#95bf47]/8 text-[#02474f] dark:bg-[#95bf47]/12 dark:text-white">
      <span className="text-base font-black tracking-tight">S</span>
    </div>
  )
}

function MetaMark() {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1877f2]/20 bg-[#1877f2]/8 text-[#1877f2] dark:bg-[#1877f2]/12">
      <svg className="h-8 w-8" viewBox="0 0 64 40" fill="none" aria-hidden="true">
        <path
          d="M6 30C11 13 18 6 25 18l7 12 7-12C46 6 53 13 58 30"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export function Comparison() {
  return (
    <section className="theme-bg-alt relative overflow-hidden bg-white py-14 md:py-18">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(3,90,100,0.055),transparent_24%),radial-gradient(circle_at_82%_28%,rgba(255,151,2,0.055),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.92),rgba(247,250,251,0.74))] dark:bg-[radial-gradient(circle_at_18%_18%,rgba(0,194,255,0.105),transparent_25%),radial-gradient(circle_at_82%_28%,rgba(255,151,2,0.08),transparent_28%),linear-gradient(180deg,rgba(2,19,28,0.96),rgba(1,33,43,0.9))]" />
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <motion.div
          className="absolute -left-28 top-4 h-96 w-96 rounded-full bg-[#035a64]/7 blur-3xl dark:bg-[#00c2ff]/12"
          animate={{ x: [0, 14, 0], y: [0, -10, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-5rem] top-24 h-80 w-80 rounded-full bg-[#ff9702]/7 blur-3xl dark:bg-[#ff9702]/12"
          animate={{ x: [0, -12, 0], y: [0, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-r from-transparent via-[#035a64]/4 to-transparent dark:via-[#00c2ff]/8" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(3,90,100,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(3,90,100,0.04)_1px,transparent_1px)] bg-[size:92px_92px] opacity-35 [mask-image:radial-gradient(circle_at_50%_52%,black,transparent_74%)] dark:bg-[linear-gradient(rgba(0,194,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,151,2,0.04)_1px,transparent_1px)] dark:opacity-30" />
      <div className="pointer-events-none absolute left-[8%] top-16 h-2 w-2 rounded-full bg-[#00c2ff]/20 shadow-[0_0_28px_rgba(0,194,255,0.3)] dark:bg-[#00c2ff]/45" />
      <div className="pointer-events-none absolute right-[16%] top-32 h-1.5 w-1.5 rounded-full bg-[#ff9702]/25 shadow-[0_0_24px_rgba(255,151,2,0.25)] dark:bg-[#ff9702]/55" />
      <div className="pointer-events-none absolute bottom-28 left-[22%] h-2.5 w-2.5 rounded-full bg-[#035a64]/12 shadow-[0_0_28px_rgba(3,90,100,0.16)] dark:bg-[#00c2ff]/30" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative grid gap-5 lg:grid-cols-2 lg:gap-9"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="group rounded-[28px] border border-[#02474f]/8 bg-white/68 p-7 shadow-[0_18px_55px_rgba(2,71,79,0.075)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-[#00c2ff]/28 hover:bg-white/78 hover:shadow-[0_24px_70px_rgba(3,90,100,0.11)] dark:border-[#00c2ff]/14 dark:bg-[#062533]/64 dark:shadow-[0_20px_70px_rgba(0,0,0,0.24)] dark:hover:border-[#00c2ff]/34 dark:hover:shadow-[0_26px_80px_rgba(0,194,255,0.08)] md:p-9">
            <h2 className="theme-heading text-3xl font-semibold leading-[1.12] text-[#02474f] md:text-[2.35rem]">
              Why Choose
              <span className="block text-[#ff9702]">M2 Digital Media?</span>
            </h2>
            <ul className="mt-8 space-y-3.5">
              {m2Benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00c2ff]/8 text-[#027c8d] ring-1 ring-[#00c2ff]/16 dark:bg-[#00c2ff]/12 dark:text-[#8beeff]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="theme-muted text-sm leading-7 text-gray-600 md:text-[15px]">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex items-center justify-center py-1 lg:absolute lg:left-1/2 lg:top-1/2 lg:z-10 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:py-0">
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/75 bg-white/80 text-[13px] font-semibold tracking-wide text-[#ff9702] shadow-[0_14px_38px_rgba(2,71,79,0.12),0_0_32px_rgba(255,151,2,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#061d27]/80 dark:text-[#ff9702] dark:shadow-[0_14px_44px_rgba(255,151,2,0.12)]">
              VS.
            </div>
          </div>

          <div className="group rounded-[28px] border border-[#02474f]/7 bg-white/54 p-7 shadow-[0_18px_55px_rgba(2,71,79,0.045)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-red-300/38 hover:bg-white/66 hover:shadow-[0_24px_70px_rgba(239,68,68,0.055)] dark:border-white/8 dark:bg-[#071d28]/58 dark:shadow-[0_20px_70px_rgba(0,0,0,0.2)] dark:hover:border-red-400/26 dark:hover:shadow-[0_26px_80px_rgba(239,68,68,0.06)] md:p-9 lg:pl-11">
            <h3 className="theme-heading text-3xl font-semibold leading-[1.12] text-[#02474f] md:text-[2.35rem]">
              Other Agencies
            </h3>
            <ul className="mt-8 space-y-3.5">
              {otherAgencies.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50/70 text-red-400 ring-1 ring-red-100/80 dark:bg-red-500/8 dark:text-red-300/90 dark:ring-red-400/16">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <span className="theme-muted text-sm leading-7 text-gray-500 md:text-[15px]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          className="mt-7 grid gap-5 lg:grid-cols-2"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <PartnerCard
            label="LEADING SHOPIFY PARTNER"
            title="Shopify Official Partner"
            subtitle="WHAT ARE YOUR ADVANTAGES?"
            description="We build high-converting Shopify stores optimized for speed, conversion, and modern user experience."
            bullet="Conversion-focused Shopify development"
            cta="Let's Talk Shopify"
            href="/get-a-quote"
            logo={<ShopifyMark />}
          />
          <PartnerCard
            label="LEADING META BUSINESS PARTNER"
            title="Meta Official Partner"
            subtitle="WHAT ARE YOUR ADVANTAGES?"
            description="Scale your business with strategic Meta advertising campaigns focused on ROI and lead generation."
            bullet="Performance-driven Meta ad strategies"
            cta="Let's Talk Meta"
            href="/get-a-quote"
            logo={<MetaMark />}
          />
        </motion.div>
      </div>
    </section>
  )
}

function PartnerCard({
  label,
  title,
  subtitle,
  description,
  bullet,
  cta,
  href,
  logo,
}: {
  label: string
  title: string
  subtitle: string
  description: string
  bullet: string
  cta: string
  href: string
  logo: ReactNode
}) {
  return (
    <div className="group rounded-[22px] border border-[#02474f]/8 bg-white/70 p-5 shadow-[0_16px_48px_rgba(2,71,79,0.055)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-[#ff9702]/28 hover:bg-white/82 hover:shadow-[0_22px_60px_rgba(255,151,2,0.09)] dark:border-white/8 dark:bg-[#061f2a]/62 dark:shadow-[0_18px_60px_rgba(0,0,0,0.2)] dark:hover:border-[#ff9702]/30 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff9702]">{label}</p>
          <h3 className="theme-heading mt-4 text-xl font-semibold text-[#02474f] md:text-[1.45rem]">{title}</h3>
        </div>
        {logo}
      </div>
      <p className="theme-muted mt-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500">{subtitle}</p>
      <p className="theme-muted mt-3 text-sm leading-7 text-gray-600">{description}</p>
      <div className="mt-4 flex items-start gap-3">
        <span className="mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded bg-[#00c875]/85 text-white shadow-sm shadow-[#00c875]/20">
          <Check className="h-3 w-3" />
        </span>
        <span className="theme-muted text-sm leading-6 text-gray-600">{bullet}</span>
      </div>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff9702] transition-all duration-300 group-hover:gap-3"
      >
        {cta}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}
