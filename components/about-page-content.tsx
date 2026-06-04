"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion"
import { ArrowRight, Award, BadgeCheck, Check, Globe2, PhoneCall, Rocket, ShieldCheck, Target, X } from "lucide-react"
import Link from "next/link"

const counters = [
  { value: "500+", label: "Clients Served" },
  { value: "700+", label: "Projects Delivered" },
  { value: "10+", label: "Countries Served" },
  { value: "98%", label: "Client Satisfaction" },
]

const timeline = [
  { year: "2018", title: "ZM Media Agency Founded" },
  { year: "2020", title: "Expanded Social Media & Digital Services" },
  { year: "2022", title: "First International Client Acquired" },
  { year: "2023", title: "100+ Projects Delivered" },
  { year: "2025", title: "Rebranded As M2 Digital Media" },
  { year: "2026", title: "Serving Clients Across Multiple Countries" },
]

const m2 = ["In-house execution", "Custom strategies", "Dedicated support", "Transparent communication", "ROI-first mindset", "No hidden fees", "Long-term partnerships"]
const typical = ["Unknown outsourcing", "Template-first thinking", "Slow support", "Vague updates", "Vanity metrics", "Surprise charges", "Short-term delivery"]
const founderSkills = ["Shopify Development", "WordPress Development", "Meta Ads", "Conversion Optimization", "Growth Strategy"]
const process = ["Discovery Call", "Strategy Planning", "Design & Development", "Launch", "Growth & Optimization"]
const partners = [
  { name: "Shopify Partner", label: "Commerce", accent: "#95BF47" },
  { name: "Meta Business Partner", label: "Performance Ads", accent: "#1877F2" },
]
const countries = [
  { name: "Pakistan", flag: "🇵🇰" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "UK", flag: "🇬🇧" },
  { name: "USA", flag: "🇺🇸" },
  { name: "Canada", flag: "🇨🇦" },
]
const heroServices = ["Social Media Growth Strategy", "Meta Ads Management", "Shopify Development", "WordPress Development", "Conversion Optimization", "Video Editing"]
const visionMission = [
  {
    title: "Vision",
    text: "To be recognized as a trusted global partner for businesses seeking excellence in social media growth, digital branding, and online presence management.",
  },
  {
    title: "Mission",
    text: "To empower businesses with reliable, creative, and results-driven digital solutions that help them build visibility, generate leads, and achieve sustainable growth.",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

export function AboutPageContent() {
  const reduceMotion = useReducedMotion()
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <LazyMotion features={domAnimation}>
      <main>
        <section className="theme-bg hero-cinematic relative overflow-hidden bg-white pt-20 sm:pt-24 lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:pt-20">
          <div className="hero-ambient-mesh pointer-events-none absolute inset-0" />
          <div className="hero-ambient-grid pointer-events-none absolute inset-0" />
          <m.div
            className="pointer-events-none absolute left-1/3 top-0 h-[420px] w-[420px] rounded-full bg-[#ff9702]/10 blur-[100px]"
            animate={reduceMotion ? undefined : { x: [0, 16, 0], y: [0, -10, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <m.div
            className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-[#035a64]/45 blur-[90px]"
            animate={reduceMotion ? undefined : { x: [0, -14, 0], y: [0, 12, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 lg:pb-8">
            <div className="grid gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
              <m.div initial="hidden" animate="visible" variants={fadeUp} transition={transition}>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#ff9702]">ABOUT M2 DIGITAL MEDIA</p>
                <h1 className="font-['XSpace',var(--font-poppins),sans-serif] text-[clamp(2.25rem,6vw,4.15rem)] font-black leading-[1.05] tracking-normal text-[#02474f] dark:text-white">
                  A Social Media Agency Built For{" "}
                  <span className="text-[#ff9702]">Digital Growth</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base font-semibold leading-8 text-[#365f65] dark:text-white lg:text-lg">
                  M2 Digital Media helps businesses grow with social media management, Meta advertising, Shopify and WordPress development, video editing, and conversion-focused digital strategy.
                </p>
                <div className="mt-6 flex flex-col gap-3 min-[430px]:flex-row">
                  <Link href="/get-a-quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff9702] px-7 py-3.5 text-sm font-black text-[#02474f] shadow-lg shadow-[#ff9702]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e68600]">
                    Let&apos;s Talk Business <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/our-work" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#02474f]/18 bg-white/70 px-7 py-3.5 text-sm font-bold text-[#02474f] shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-[#ff9702]/40 hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/8">
                    View Our Work
                  </Link>
                </div>
              </m.div>

              <m.div className="relative" initial="hidden" animate="visible" variants={fadeUp} transition={{ ...transition, delay: 0.08 }}>
                <div className="rounded-[28px] border border-white/45 bg-white/72 p-5 shadow-[0_24px_70px_rgba(2,71,79,0.14)] backdrop-blur-2xl dark:border-white/12 dark:bg-white/[0.075] dark:shadow-2xl dark:shadow-black/25 sm:p-6">
                  <div className="flex items-start justify-between gap-4 border-b border-[#02474f]/10 pb-4 dark:border-white/10">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff9702]">Why Brands Choose M2</p>
                      <h2 className="mt-2 font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#02474f] dark:text-white">Strategy, execution, and steady growth</h2>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ff9702] text-[#02474f]">
                      <Target className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {heroServices.map((service) => (
                      <div key={service} className="flex items-center gap-3 rounded-2xl border border-[#02474f]/8 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.055]">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff9702] text-[#02474f]">
                          <Check className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-black leading-5 text-[#02474f] dark:text-white">{service}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {counters.map((item) => (
                      <div key={item.label} className="rounded-2xl border border-[#02474f]/8 bg-[#02474f] p-4 text-white shadow-lg shadow-[#02474f]/10 dark:border-white/10 dark:bg-white/[0.07]">
                        <p className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#ff9702]">{item.value}</p>
                        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/74">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </m.div>
            </div>
          </div>
        </section>

        <PremiumSection eyebrow="Our Story" title="How M2 Digital Media Evolved From ZM Media Agency To A Modern Growth Partner" description="A Lahore-focused social media agency story built on real client work, practical digital execution, and long-term growth partnerships.">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <article className="lg:sticky lg:top-24">
              <RevealCard>
              <p className="text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">
                M2 Digital Media&apos;s journey began in 2018 with the launch of ZM Media Agency, built with a simple goal: helping businesses strengthen their online presence and attract more customers through effective digital solutions.
              </p>
              <p className="mt-4 text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">
                Over the years, the agency worked with businesses across different industries, delivering social media management, website development, paid advertising, and digital growth strategies. As client needs evolved and the company expanded its capabilities, the vision grew beyond traditional agency services.
              </p>
              <p className="mt-4 text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">
                In 2025, ZM Media Agency officially evolved into M2 Digital Media, reflecting a stronger focus on scalable growth, modern web solutions, performance marketing, and long-term business partnerships.
              </p>
              <p className="mt-4 text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">
                Today, M2 Digital Media serves businesses across Pakistan and international markets, helping brands generate leads, increase visibility, improve conversions, and build sustainable online growth through data-driven strategies and creative execution.
              </p>
              <div className="mt-6 rounded-2xl border border-[#02474f]/10 bg-[#02474f] p-5 text-white dark:border-white/10 dark:bg-white/[0.07]">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff9702]">Social Media Agency Lahore</p>
                <p className="mt-2 text-sm font-medium leading-7 text-white/78">
                  The team brings first-hand experience across social media, paid ads, websites, and conversion strategy for businesses that need dependable digital growth support.
                </p>
              </div>
              </RevealCard>
            </article>

            <ol className="grid gap-6" aria-label="M2 Digital Media company timeline">
              {timeline.map((item, index) => (
                <li key={item.title}>
                  <RevealCard delay={index * 0.05}>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#02474f] font-['XSpace',var(--font-poppins),sans-serif] text-xl font-black text-[#ff9702] dark:bg-[#ff9702] dark:text-[#02474f]">
                      {item.year}
                    </div>
                    <div>
                      <h3 className="font-['XSpace',var(--font-poppins),sans-serif] text-xl font-black text-[#02474f] dark:text-white">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium leading-7 text-[#5b7378] dark:text-white/72">
                        {getTimelineDescription(item.year)}
                      </p>
                    </div>
                  </div>
                  </RevealCard>
                </li>
              ))}
            </ol>
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Vision & Mission" title="What Guides Our Work" description="A practical growth mindset shaped by trust, creativity, clear communication, and measurable digital outcomes.">
          <div className="grid gap-5 lg:grid-cols-2">
            {visionMission.map((item, index) => (
              <RevealCard key={item.title} delay={index * 0.05}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff9702] text-[#02474f]">
                  {item.title === "Vision" ? <Globe2 className="h-7 w-7" /> : <Target className="h-7 w-7" />}
                </div>
                <h3 className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#02474f] dark:text-white">{item.title}</h3>
                <p className="mt-4 text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">{item.text}</p>
              </RevealCard>
            ))}
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Why Clients Choose M2" title="Built Different From Typical Agencies" description="A clear operating model for serious business growth, not placeholder marketing activity.">
          <div className="grid gap-5 lg:grid-cols-2">
            <CompareCard title="Why Choose M2 Digital Media" items={m2} positive />
            <CompareCard title="Typical Agencies" items={typical} />
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Founder" title="Meet The Founder" description="Strategy-led execution guided by a founder who understands websites, performance marketing, and conversion-focused growth.">
          <RevealCard className="overflow-hidden p-0">
            <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
              <div className="relative min-h-[260px] bg-[#02474f] p-5 text-white sm:min-h-[340px] sm:p-8 lg:min-h-[360px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,151,2,0.22),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_46%)]" />
                <div className="relative flex h-full min-h-[220px] items-end justify-center overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.065] sm:min-h-[300px]">
                  <div className="absolute inset-x-8 bottom-0 h-44 rounded-t-full bg-[#ff9702]/18 blur-2xl sm:inset-x-10 sm:h-56" />
                  <div className="relative mb-6 flex h-36 w-36 items-center justify-center rounded-[28px] border border-white/15 bg-white/10 font-['XSpace',var(--font-poppins),sans-serif] text-4xl font-black text-[#ff9702] shadow-2xl shadow-black/20 backdrop-blur-xl sm:mb-8 sm:h-56 sm:w-56 sm:rounded-[34px] sm:text-5xl">
                    MA
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-8 lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff9702]">Founder Profile</p>
                <h3 className="mt-3 whitespace-nowrap font-['XSpace',var(--font-poppins),sans-serif] text-[clamp(1.85rem,8vw,2.75rem)] font-black leading-tight text-[#02474f] dark:text-white">Mohayee Ahmed</h3>
                <p className="mt-2 text-sm font-black text-[#02474f]/70 dark:text-white/68">Founder & Growth Strategist</p>
                <p className="mt-4 text-sm font-medium leading-7 text-[#5b7378] dark:text-white/72 sm:mt-5">
                  Mohayee Ahmed leads M2 Digital Media with a practical growth mindset: build digital assets that look premium, load fast, communicate clearly, and help businesses convert more visitors into leads, sales, and long-term customers.
                </p>
                <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2">
                  {founderSkills.map((skill) => (
                    <div key={skill} className="flex items-center gap-3 rounded-lg border border-[#02474f]/10 bg-[#f3f8f9] p-4 dark:border-white/10 dark:bg-white/[0.055]">
                      <BadgeCheck className="h-5 w-5 shrink-0 text-[#ff9702]" />
                      <span className="text-sm font-black text-[#02474f] dark:text-white">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealCard>
        </PremiumSection>

        <PremiumSection eyebrow="Process" title="How We Work" description="A simple, senior-led process designed to reduce friction and keep each project moving toward business outcomes.">
          <div className="grid gap-4 md:grid-cols-5">
            {process.map((step, index) => (
              <RevealCard key={step} delay={index * 0.05} className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#02474f] font-black text-white dark:bg-[#ff9702] dark:text-[#02474f]">{index + 1}</div>
                <h3 className="font-['XSpace',var(--font-poppins),sans-serif] text-lg font-black text-[#02474f] dark:text-white">{step}</h3>
              </RevealCard>
            ))}
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Certifications & Partners" title="Trusted Platform Experience" description="Partner capabilities that support modern ecommerce, paid social, and online growth execution.">
          <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
            {partners.map((partner) => (
              <RevealCard key={partner.name} className="group relative overflow-hidden text-center hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(2,71,79,0.12)]">
                <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: partner.accent }} />
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#02474f]/10 bg-[#f3f8f9] transition-transform duration-300 group-hover:scale-105 dark:border-white/10 dark:bg-white/[0.07]">
                  <ShieldCheck className="h-9 w-9" style={{ color: partner.accent }} />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#ff9702]">{partner.label}</p>
                <h3 className="mt-2 font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#02474f] dark:text-white">{partner.name}</h3>
                <p className="mt-3 text-sm font-medium leading-6 text-[#5b7378] dark:text-white/70">Focused platform expertise for brands that need reliable implementation and growth support.</p>
              </RevealCard>
            ))}
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Global Clients" title="Serving Clients Worldwide" description="From Lahore, M2 Digital Media works virtually with businesses across Pakistan and international markets.">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {countries.map((country, index) => (
              <RevealCard key={country.name} delay={index * 0.04} className="p-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f8f9] text-3xl shadow-inner dark:bg-white/[0.07]">
                  {country.flag}
                </div>
                <p className="mt-3 text-sm font-black text-[#02474f] dark:text-white">{country.name}</p>
              </RevealCard>
            ))}
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Why Businesses Work With M2 Digital Media" title="A Virtual Growth Partner For Social Media, Websites, And Paid Ads" description="Clear strategy, practical execution, and communication that helps business owners understand what is happening with their digital presence.">
          <div className="grid gap-5 lg:grid-cols-3">
            <RevealCard className="lg:col-span-2">
              <h3 className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#02474f] dark:text-white">Digital support built around real business goals</h3>
              <p className="mt-4 text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">
                At M2 Digital Media, we simplify the digital world for businesses of all sizes. As a virtual growth partner, we help brands strengthen their online presence through social media management, Meta advertising, Shopify development, WordPress websites, video editing, and conversion-focused strategies.
              </p>
              <p className="mt-4 text-sm font-medium leading-8 text-[#5b7378] dark:text-white/72">
                Whether you are launching a new business, scaling an ecommerce store, or generating leads for a service-based company, our team builds tailored solutions around practical objectives. We focus on long-term partnerships, transparent communication, measurable results, and strategies that help businesses grow consistently in a competitive digital landscape.
              </p>
            </RevealCard>
            <RevealCard>
              <h3 className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#02474f] dark:text-white">What can M2 Digital Media help with?</h3>
              <div className="mt-5 grid gap-3">
                {["Social media management", "Meta ads for lead generation and ecommerce", "Shopify and WordPress website development", "Conversion optimization and digital growth strategy"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff9702] text-[#02474f]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-sm font-bold leading-7 text-[#5b7378] dark:text-white/72">{item}</p>
                  </div>
                ))}
              </div>
            </RevealCard>
          </div>
        </PremiumSection>

        <PremiumSection eyebrow="Results" title="Results That Matter" description="Performance signals that show M2 Digital Media is built for execution, trust, and measurable business outcomes.">
          <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-4 lg:grid-cols-4">
            {counters.map((item, index) => (
              <RevealCard key={item.label} delay={index * 0.05} className="flex h-full flex-col items-center justify-center !p-4 text-center sm:!p-6">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff9702] text-[#02474f] sm:mb-4 sm:h-12 sm:w-12">
                  <Award className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <m.div
                  className="font-['XSpace',var(--font-poppins),sans-serif] text-[clamp(2rem,9vw,2.5rem)] font-black leading-none text-[#02474f] dark:text-white"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  {item.value}
                </m.div>
                <p className="mt-2 min-h-[2.25rem] text-xs font-bold leading-5 text-[#5b7378] dark:text-white/70 sm:text-sm">{item.label}</p>
              </RevealCard>
            ))}
          </div>
        </PremiumSection>

        <section className="theme-bg relative overflow-hidden bg-[#02474f] py-14 md:py-20">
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
                <Rocket className="h-4 w-4" />
                Growth starts here
              </div>
              <h2 className="font-['XSpace',var(--font-poppins),sans-serif] text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                Ready To Scale Your Business?
              </h2>
              <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-white/78 lg:text-lg">
                Stop losing customers to outdated websites and ineffective marketing. Let&apos;s build a growth system designed to generate more leads, sales and revenue.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["500+", "Clients"],
                  ["700+", "Projects"],
                  ["10+", "Countries"],
                  ["98%", "Satisfaction"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                    <div className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#ff9702]">{value}</div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-white/64">{label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
                <Link href="/get-a-quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff9702] px-7 py-3.5 text-sm font-black text-[#02474f] shadow-lg shadow-[#ff9702]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e68600]">
                  <PhoneCall className="h-4 w-4" /> Get A Free Strategy Call
                </Link>
                <Link href="/our-work" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:border-[#ff9702]/45 hover:bg-white/[0.1]">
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
                {["Website Audit", "Growth Roadmap", "Conversion Analysis", "Marketing Recommendations"].map((item) => (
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
                  <Link href="/get-a-quote" className="inline-flex items-center gap-2 rounded-full bg-[#02474f] px-4 py-2.5 text-xs font-black text-white transition-all duration-300 hover:bg-[#013840]">
                    Book Now <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </m.div>
          </div>
        </section>
      </main>
    </LazyMotion>
  )
}

function getTimelineDescription(year: string) {
  const descriptions: Record<string, string> = {
    "2018": "The company started as ZM Media Agency with a clear focus on helping businesses improve online visibility and customer acquisition.",
    "2020": "The service mix expanded to support social media management, websites, paid advertising, and broader digital growth needs.",
    "2022": "The agency began serving international clients, adding cross-market experience to its local business knowledge.",
    "2023": "More than 100 projects had been delivered across digital campaigns, website work, and growth-focused client support.",
    "2025": "ZM Media Agency officially evolved into M2 Digital Media, marking a sharper focus on scalable growth and modern digital solutions.",
    "2026": "M2 Digital Media now supports clients across multiple countries with social media, performance marketing, web development, and conversion strategy.",
  }

  return descriptions[year] ?? ""
}

function PremiumSection({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="theme-bg-alt relative overflow-hidden bg-white py-14 dark:bg-[#031f25] md:py-20">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(2,71,79,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(2,71,79,0.035)_1px,transparent_1px)] bg-[size:38px_38px] dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl md:mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#ff9702]">{eyebrow}</p>
          <h2 className="font-['XSpace',var(--font-poppins),sans-serif] text-3xl font-black leading-tight text-[#02474f] dark:text-white sm:text-4xl">{title}</h2>
          <p className="mt-3 text-sm font-medium leading-7 text-[#536f74] dark:text-white/72 sm:text-base">{description}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

function RevealCard({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      className={`rounded-[22px] border border-[#02474f]/10 bg-white/82 p-6 shadow-[0_16px_48px_rgba(2,71,79,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.055] dark:shadow-[0_18px_50px_rgba(0,0,0,0.24)] ${className}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}

function CompareCard({ title, items, positive = false }: { title: string; items: string[]; positive?: boolean }) {
  return (
    <RevealCard>
      <h3 className="font-['XSpace',var(--font-poppins),sans-serif] text-2xl font-black text-[#02474f] dark:text-white">{title}</h3>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${positive ? "bg-[#ff9702] text-[#02474f]" : "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-300"}`}>
              {positive ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
            </span>
            <span className="text-sm font-medium leading-7 text-[#5b7378] dark:text-white/70">{item}</span>
          </li>
        ))}
      </ul>
    </RevealCard>
  )
}
