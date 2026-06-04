import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MessageCircle, Mail, Phone } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { services } from "@/lib/site-data"
import { getBreadcrumbJsonLd } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Get A Quote | M2 Digital Media",
  description: "Request a quote from M2 Digital Media for web design, social media, ads, video editing, and digital growth services.",
}

export default function GetAQuotePage() {
  const jsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Get A Quote", path: "/get-a-quote" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Get A Quote"
        title="Tell Us About Your"
        highlight="Project"
        description="Share a few details and we will help you choose the right digital solution for your goals."
      />

      <section className="theme-bg-alt bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
            <form className="theme-card bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-lg shadow-black/5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="theme-heading block text-sm font-semibold text-[#02474f] mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="theme-input w-full rounded-xl border border-gray-200 px-4 py-3 text-[#02474f] outline-none focus:border-[#ff9702] focus:ring-2 focus:ring-[#ff9702]/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="theme-heading block text-sm font-semibold text-[#02474f] mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="theme-input w-full rounded-xl border border-gray-200 px-4 py-3 text-[#02474f] outline-none focus:border-[#ff9702] focus:ring-2 focus:ring-[#ff9702]/20"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="theme-heading block text-sm font-semibold text-[#02474f] mb-2">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="theme-input w-full rounded-xl border border-gray-200 px-4 py-3 text-[#02474f] outline-none focus:border-[#ff9702] focus:ring-2 focus:ring-[#ff9702]/20"
                    placeholder="+92"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="theme-heading block text-sm font-semibold text-[#02474f] mb-2">
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="theme-input w-full rounded-xl border border-gray-200 px-4 py-3 text-[#02474f] outline-none focus:border-[#ff9702] focus:ring-2 focus:ring-[#ff9702]/20"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a service</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="theme-heading block text-sm font-semibold text-[#02474f] mb-2">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="theme-input w-full rounded-xl border border-gray-200 px-4 py-3 text-[#02474f] outline-none focus:border-[#ff9702] focus:ring-2 focus:ring-[#ff9702]/20"
                  placeholder="Tell us about your goals, timeline, and what you need help with."
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#ff9702] hover:bg-[#e68600] text-[#02474f] font-semibold px-8 py-3 rounded-full transition-colors"
              >
                Submit Request
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <aside className="theme-bg bg-[#02474f] rounded-2xl p-6 md:p-8 h-fit">
              <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
                Fast Response
              </p>
              <h2 className="theme-heading text-3xl font-bold text-white mb-4">
                Prefer a quick chat?
              </h2>
              <p className="theme-muted text-white/70 leading-relaxed mb-6">
                Reach out directly on WhatsApp or send us an email. We will guide you through the cleanest next step for your project.
              </p>

              <div className="space-y-3">
                <Link
                  href="https://wa.me/921234567890"
                  className="flex items-center gap-3 bg-[#ff9702] hover:bg-[#e68600] text-[#02474f] font-semibold px-5 py-4 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </Link>
                <a
                  href="mailto:info@m2digitalmedia.com"
                  className="flex items-center gap-3 border border-white/15 text-white hover:bg-white/5 px-5 py-4 rounded-xl transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#ff9702]" />
                  info@m2digitalmedia.com
                </a>
                <a
                  href="tel:+921234567890"
                  className="flex items-center gap-3 border border-white/15 text-white hover:bg-white/5 px-5 py-4 rounded-xl transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#ff9702]" />
                  +92 123 4567890
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
