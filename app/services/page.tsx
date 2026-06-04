import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { CTA } from "@/components/cta"
import { services } from "@/lib/site-data"
import { getBreadcrumbJsonLd } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Services | M2 Digital Media",
  description: "Explore M2 Digital Media services including Shopify website development, WordPress website development, Meta Ads, and video editing.",
}

export default function ServicesPage() {
  const jsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Our Services"
        title="Digital Services Built For"
        highlight="Growth"
        description="End-to-end digital solutions shaped around clean design, strong performance, and measurable business results."
      />

      <section className="theme-bg-alt bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                className="theme-card bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="mb-4">{service.icon}</div>
                <h2 className="theme-heading text-xl font-semibold text-[#02474f] mb-3">
                  {service.title}
                </h2>
                <p className="theme-muted text-gray-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight} className="theme-muted flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-[#ff9702]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1 text-[#ff9702] font-medium text-sm group-hover:gap-2 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
