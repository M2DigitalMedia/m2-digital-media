import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { CTA } from "@/components/cta"
import { getBreadcrumbJsonLd } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Our Work | M2 Digital Media",
  description: "Explore M2 Digital Media website, social media, branding, and SEO project work.",
}

export default function OurWorkPage() {
  const jsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Work", path: "/our-work" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Our Work"
        title="Case Study Style"
        highlight="Projects"
        description="A focused look at digital experiences shaped for clarity, credibility, and business growth."
      />
      <PortfolioGrid />
      <CTA />
    </>
  )
}
