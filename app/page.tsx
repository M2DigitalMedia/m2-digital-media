import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { HallOfTrust } from "@/components/hall-of-trust"
import { Services } from "@/components/services"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Portfolio } from "@/components/portfolio"
import { Comparison } from "@/components/comparison"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Blog } from "@/components/blog"
import { CTA } from "@/components/cta"
import { getBreadcrumbJsonLd, getHomepageFaqJsonLd } from "@/lib/schema"

export default function Home() {
  const jsonLd = [
    getHomepageFaqJsonLd(),
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }]),
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Stats />
      <HallOfTrust />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Comparison />
      <Testimonials />
      <FAQ />
      <Blog />
      <CTA />
    </>
  )
}
