import { ArrowRight, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { services } from "@/lib/site-data"

const serviceDetails: Record<
  string,
  {
    title: string
    description: string
    bullets: string[]
  }
> = {
  "shopify-website-designing-development": {
    title: "Shopify Website Design & Development",
    description: "Conversion-focused Shopify stores built for speed, clarity, and seamless buying experiences.",
    bullets: ["High-converting stores", "Fast performance", "Mobile optimized"],
  },
  "wordpress-website-designing-development": {
    title: "WordPress Website Design & Development",
    description: "Custom WordPress websites with polished design, SEO structure, and easy content control.",
    bullets: ["SEO friendly", "Custom design", "Easy management"],
  },
  "meta-ads": {
    title: "Meta Ads",
    description: "Performance-led Facebook and Instagram campaigns designed to generate qualified leads.",
    bullets: ["Facebook Ads", "Instagram Ads", "Lead generation"],
  },
  "video-editing": {
    title: "Video Editing",
    description: "Premium video edits for short-form campaigns, commercials, and high-retention social content.",
    bullets: ["Reels editing", "Commercial videos", "Social content"],
  },
}

const featuredServices = services.filter((service) => service.slug in serviceDetails)

export function Services() {
  return (
    <section id="services" className="theme-bg-alt relative overflow-hidden bg-white py-12 md:py-16">
      <div className="pointer-events-none absolute inset-x-0 top-[48%] h-36 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#ff9702]/8 to-transparent dark:via-[#ff9702]/10" />
      <div className="pointer-events-none absolute left-1/2 top-20 h-64 w-[min(760px,90vw)] -translate-x-1/2 rounded-full bg-[#035a64]/8 blur-3xl dark:bg-[#035a64]/25" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
            What We Do
          </p>
          <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f]">
            Powerful Digital Solutions For Your Business{" "}
            <span className="text-[#ff9702]">Growth</span>
          </h2>
          <p className="theme-muted mt-4 text-gray-600">
            We offer end-to-end digital services that help brands establish, grow, and dominate their online presence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-5">
          {featuredServices.map((service) => {
            const detail = serviceDetails[service.slug]

            return (
              <div
                key={service.title}
                className="group flex h-full min-h-[430px] flex-col rounded-2xl border border-[#02474f]/10 bg-white/85 p-6 shadow-lg shadow-[#02474f]/[0.05] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ff9702]/40 hover:shadow-2xl hover:shadow-[#ff9702]/10 dark:border-white/10 dark:bg-[#031f28]/88 dark:shadow-black/20 dark:hover:border-[#ff9702]/45 dark:hover:shadow-[#ff9702]/12"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ff9702]/10 shadow-inner shadow-white/40 transition-all duration-300 group-hover:bg-[#ff9702]/15 group-hover:scale-105 dark:bg-white/[0.06] dark:shadow-none [&_svg]:h-14 [&_svg]:w-14">
                  {service.icon}
                </div>
                <h3 className="theme-heading min-h-[58px] text-xl font-bold leading-tight text-[#02474f]">
                  {detail.title}
                </h3>
                <p className="theme-muted mt-4 text-sm leading-relaxed text-gray-500">
                  {detail.description}
                </p>

                <div className="mt-7">
                  <h4 className="theme-heading text-lg font-bold text-[#02474f]">Start with...</h4>
                  <ul className="mt-4 space-y-3">
                    {detail.bullets.map((bullet) => (
                      <li key={bullet} className="theme-muted flex items-center gap-2.5 text-sm font-medium text-gray-600">
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#ff9702]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-auto inline-flex items-center justify-center gap-2 pt-8 text-sm font-bold uppercase tracking-[0.22em] text-[#02474f] transition-all duration-300 group-hover:text-[#ff9702] dark:text-white dark:group-hover:text-[#ff9702]"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
