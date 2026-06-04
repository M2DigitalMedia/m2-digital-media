"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion"
import { ArrowRight, Check, Star } from "lucide-react"
import Link from "next/link"

const trustBadges = [
  "500+ Clients Served",
  "700+ Projects Delivered",
  "10+ Countries Served",
  "98% Client Satisfaction",
]

const auditItems = ["Shopify Partner", "Meta Partner"]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <LazyMotion features={domAnimation}>
      <section className="theme-bg-alt relative isolate overflow-hidden bg-white pt-20 text-[#02474f] dark:bg-[#031f25] sm:pt-32 lg:pt-34">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(2,71,79,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(2,71,79,0.045)_1px,transparent_1px)] bg-[size:42px_42px] opacity-70 dark:bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]" />
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] top-24 -z-10 h-72 w-72 rounded-full bg-[#ff9702]/18 blur-3xl"
          animate={prefersReducedMotion ? undefined : { x: [0, 14, 0], y: [0, -10, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 right-[8%] -z-10 h-80 w-80 rounded-full bg-[#02474f]/12 blur-3xl dark:bg-[#00c2ff]/10"
          animate={prefersReducedMotion ? undefined : { x: [0, -16, 0], y: [0, 12, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute left-[18%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#ff9702]/50 shadow-[0_0_18px_rgba(255,151,2,0.45)]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-[24%] top-[22%] h-2 w-2 rounded-full bg-[#02474f]/25 shadow-[0_0_18px_rgba(2,71,79,0.22)] dark:bg-white/30" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[18%] left-[46%] h-1.5 w-1.5 rounded-full bg-[#ff9702]/40 shadow-[0_0_18px_rgba(255,151,2,0.35)]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:min-h-[calc(100svh-150px)]">
            <m.div
              className="min-w-0"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={transition}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#02474f]/10 bg-white/76 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#ff9702] shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
                <span className="h-2 w-2 rounded-full bg-[#ff9702]" />
                TRUSTED DIGITAL GROWTH PARTNER
              </div>

              <h1 className="font-['XSpace',var(--font-poppins),sans-serif] text-[clamp(2.7rem,10vw,4.95rem)] font-black leading-[1.03] tracking-normal text-[#02474f] dark:text-white">
                We Build Brands
                <br />
                That <span className="text-[#ff9702]">Grow Online.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-semibold leading-8 text-[#42666c] dark:text-white/76 lg:text-lg">
                Shopify Development, WordPress Websites, Meta Ads, and Video Editing services designed to generate measurable business growth.
              </p>

              <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#ff9702] px-7 py-3.5 text-sm font-black text-[#02474f] shadow-[0_16px_34px_rgba(255,151,2,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e68600] hover:shadow-[0_20px_44px_rgba(255,151,2,0.3)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff9702]/30"
                >
                  Get Free Strategy Call
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/our-work"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#02474f]/14 bg-white/78 px-7 py-3.5 text-sm font-black text-[#02474f] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff9702]/45 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#02474f]/12 dark:border-white/12 dark:bg-white/[0.055] dark:text-white dark:hover:border-[#ff9702]/45"
                >
                  View Our Work
                </Link>
              </div>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="M2 Digital Media trust indicators">
                {trustBadges.map((badge) => (
                  <li key={badge} className="flex items-center gap-2.5 text-sm font-bold text-[#02474f] dark:text-white/82">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff9702] text-[#02474f]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {badge}
                  </li>
                ))}
              </ul>
            </m.div>

            <m.div
              className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ ...transition, delay: 0.08 }}
            >
              <m.div
                className="relative overflow-hidden rounded-[24px] border border-white/70 bg-white/76 p-5 shadow-[0_28px_80px_rgba(2,71,79,0.16)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.075] dark:shadow-[0_28px_80px_rgba(0,0,0,0.32)] sm:p-7"
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ff9702]/18 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-14 left-8 h-40 w-40 rounded-full bg-[#02474f]/10 blur-2xl dark:bg-[#00c2ff]/10" />

                <div className="relative">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-[#ff9702]">Get Your Free Growth Audit</p>
                  <h2 className="mt-3 font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black leading-tight text-[#02474f] dark:text-white sm:text-3xl">
                    Tell us where you are. We&apos;ll show the growth path.
                  </h2>
                  <p className="mt-3 text-sm font-semibold leading-6 text-[#547177] dark:text-white/70">
                    Tell us about your business and receive a free strategy recommendation.
                  </p>

                  <form className="mt-6 space-y-4" aria-label="Free growth audit request form">
                    <div>
                      <label htmlFor="hero-audit-name" className="mb-2 block text-sm font-black text-[#02474f] dark:text-white">
                        Name
                      </label>
                      <input
                        id="hero-audit-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        className="w-full rounded-2xl border border-[#02474f]/12 bg-white px-4 py-3 text-sm font-semibold text-[#02474f] outline-none transition-all duration-300 placeholder:text-[#6c858a] focus:border-[#ff9702] focus:ring-4 focus:ring-[#ff9702]/16 dark:border-white/10 dark:bg-white/[0.08] dark:text-white dark:placeholder:text-white/42"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-audit-email" className="mb-2 block text-sm font-black text-[#02474f] dark:text-white">
                        Email
                      </label>
                      <input
                        id="hero-audit-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className="w-full rounded-2xl border border-[#02474f]/12 bg-white px-4 py-3 text-sm font-semibold text-[#02474f] outline-none transition-all duration-300 placeholder:text-[#6c858a] focus:border-[#ff9702] focus:ring-4 focus:ring-[#ff9702]/16 dark:border-white/10 dark:bg-white/[0.08] dark:text-white dark:placeholder:text-white/42"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-audit-business-type" className="mb-2 block text-sm font-black text-[#02474f] dark:text-white">
                        Business Type
                      </label>
                      <select
                        id="hero-audit-business-type"
                        name="businessType"
                        defaultValue=""
                        className="w-full rounded-2xl border border-[#02474f]/12 bg-white px-4 py-3 text-sm font-semibold text-[#02474f] outline-none transition-all duration-300 focus:border-[#ff9702] focus:ring-4 focus:ring-[#ff9702]/16 dark:border-white/10 dark:bg-white/[0.08] dark:text-white"
                      >
                        <option value="" disabled>
                          Select your business type
                        </option>
                        <option value="ecommerce">Ecommerce</option>
                        <option value="service-business">Service Business</option>
                        <option value="education">Education</option>
                        <option value="real-estate">Real Estate</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#02474f] px-6 py-3.5 text-sm font-black text-white shadow-[0_16px_34px_rgba(2,71,79,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#013840] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#02474f]/20 dark:bg-[#ff9702] dark:text-[#02474f] dark:hover:bg-[#e68600]"
                    >
                      Get Free Audit
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>

                  <div className="mt-5 border-t border-[#02474f]/10 pt-5 dark:border-white/10">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 text-sm font-black text-[#02474f] dark:text-white">
                        <span className="flex text-[#ff9702]" aria-label="5 star rating">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                          ))}
                        </span>
                        4.9/5 Client Rating
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {auditItems.map((item) => (
                          <span key={item} className="rounded-full bg-[#ff9702]/12 px-3 py-1 text-xs font-black text-[#02474f] dark:bg-white/[0.08] dark:text-[#ff9702]">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </m.div>
            </m.div>
          </div>
        </div>
      </section>
    </LazyMotion>
  )
}
