import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { CTA } from "@/components/cta"
import { services } from "@/lib/site-data"
import { getBreadcrumbJsonLd, siteUrl } from "@/lib/schema"

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>
}

const shopifySlug = "shopify-website-designing-development"

const shopifyProcess = ["Discovery", "Store Architecture", "Design", "Development", "Testing", "Launch", "Optimization"]
const shopifyFeatures = ["Custom Theme Development", "Product Setup", "Collection Setup", "Payment Gateway Integration", "Shipping Configuration", "App Integration", "CRO Optimization", "Mobile Optimization"]
const shopifyIndustries = ["Fashion", "Beauty", "Electronics", "Home Decor", "Health", "B2B"]
const shopifyFaqs = [
  {
    question: "How much does a Shopify website cost in Pakistan?",
    answer:
      "Shopify website cost in Pakistan depends on store size, theme customization, product count, payment gateway setup, app integrations, and conversion requirements. A simple Shopify store usually costs less than a custom ecommerce build, while advanced stores with custom sections, product filters, subscriptions, bundles, or complex integrations require a larger budget. M2 Digital Media reviews your catalog, goals, and launch timeline before providing a clear quote.",
  },
  {
    question: "Is Shopify better than WordPress for ecommerce?",
    answer:
      "Shopify is often better for businesses that want a dedicated ecommerce platform with built-in checkout, hosting, security, product management, and app integrations. WordPress with WooCommerce can be a good fit when a business needs deeper content control or custom publishing. For fast ecommerce launches, easier management, and scalable selling, Shopify is usually the stronger option.",
  },
  {
    question: "How long does Shopify development take?",
    answer:
      "A focused Shopify website can take 2 to 4 weeks, while a more advanced Shopify store may take 4 to 8 weeks depending on design complexity, product setup, integrations, content readiness, and approval speed. M2 Digital Media shares a practical timeline after discovery so the project moves with clear milestones.",
  },
  {
    question: "Do you provide Shopify maintenance after launch?",
    answer:
      "Yes. M2 Digital Media provides Shopify maintenance support for store updates, product changes, app checks, landing pages, speed improvements, conversion improvements, tracking, and small design updates after launch.",
  },
  {
    question: "Can Shopify stores rank on Google?",
    answer:
      "Yes. Shopify can rank well on Google when the store has clean collection structure, optimized product pages, strong metadata, fast performance, useful content, internal links, and a technical SEO foundation. Shopify SEO is part of how M2 Digital Media plans store structure and page content.",
  },
  {
    question: "Which Shopify apps do you recommend?",
    answer:
      "The right Shopify apps depend on your business model. Common needs include reviews, bundles, email marketing, WhatsApp chat, shipping, subscriptions, analytics, upsells, and SEO. M2 Digital Media recommends apps carefully because too many apps can slow the store or create maintenance issues.",
  },
  {
    question: "Can you integrate Shopify payment gateways in Pakistan?",
    answer:
      "Yes. M2 Digital Media can help configure suitable Shopify payment options based on availability, business requirements, and target markets. This may include local payment solutions, manual payment methods, bank transfer options, cash on delivery, or international gateways where eligible.",
  },
  {
    question: "Can you migrate my existing website to Shopify?",
    answer:
      "Yes. M2 Digital Media can help migrate an existing ecommerce website to Shopify, including product structure, collections, content planning, redirects, theme setup, and launch checks. The migration plan depends on the current platform, data quality, and store complexity.",
  },
  {
    question: "Do you build custom Shopify themes?",
    answer:
      "Yes. M2 Digital Media builds custom Shopify theme sections and storefront experiences based on brand identity, product type, conversion goals, and mobile usability. The goal is to make the store look professional while staying easy to manage.",
  },
  {
    question: "Can you run Meta Ads for my Shopify store after launch?",
    answer:
      "Yes. M2 Digital Media can support Shopify brands with Meta Ads after launch, including campaign planning, creative direction, tracking setup, audience testing, and optimization for sales or qualified leads.",
  },
]

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return {
      title: "Service | M2 Digital Media",
    }
  }

  return {
    title: service.slug === shopifySlug ? "Shopify Website Development Agency in Pakistan | M2 Digital Media" : `${service.title} | M2 Digital Media`,
    description:
      service.slug === shopifySlug
        ? "Professional Shopify website development services in Pakistan. Custom Shopify stores built for speed, conversions, and long-term growth."
        : service.summary,
  }
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) notFound()

  const isShopifyPage = service.slug === shopifySlug
  const jsonLd = [
    getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
    ]),
    ...(isShopifyPage ? getShopifyJsonLd() : []),
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Service Detail"
        title={service.title}
        highlight=""
        description={service.summary}
      />

      <section className="theme-bg-alt bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-12 items-start">
            <article>
              <div className="mb-6">{service.icon}</div>
              <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
                What This Service Includes
              </h2>
              <p className="theme-muted text-gray-600 leading-relaxed mb-8">
                {service.summary} Every project is planned around your goals, audience, and growth priorities so the final result feels polished, practical, and easy to maintain.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {service.highlights.map((highlight) => (
                  <div key={highlight} className="theme-card bg-white border border-gray-100 rounded-xl p-5">
                    <CheckCircle2 className="w-5 h-5 text-[#ff9702] mb-3" />
                    <h3 className="theme-heading font-semibold text-[#02474f]">{highlight}</h3>
                  </div>
                ))}
              </div>

              {isShopifyPage && <ShopifyLandingContent />}
            </article>

            <aside className="theme-bg bg-[#02474f] rounded-2xl p-6 lg:p-8">
              <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
                Start Your Project
              </p>
              <h2 className="theme-heading text-2xl font-bold text-white mb-4">
                Ready to discuss {service.title}?
              </h2>
              <p className="theme-muted text-white/70 text-sm leading-relaxed mb-6">
                Share your goals and we will recommend the cleanest way to move your brand forward.
              </p>
              <Link
                href="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 bg-[#ff9702] hover:bg-[#e68600] text-[#02474f] font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Get A Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

function ShopifyLandingContent() {
  return (
    <div className="mt-14 space-y-14">
      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Why Shopify For Growing Brands
        </h2>
        <div className="theme-muted space-y-5 text-gray-600 leading-relaxed">
          <p>
            Shopify is one of the strongest ecommerce platforms for growing brands because it gives business owners a stable foundation for selling online without forcing them to manage every technical detail themselves. For brands in Pakistan and international markets, the biggest advantage is clarity. A Shopify store can be structured around products, collections, search, cart, checkout, payments, shipping, and customer communication in a way that is easy for both the buyer and the store team to understand.
          </p>
          <p>
            Growth-focused ecommerce is not only about launching a website. A serious online store needs fast product discovery, clear product pages, trustworthy checkout steps, mobile-first design, and the ability to improve over time. Shopify supports that journey well because it combines hosting, security, checkout, product management, analytics, and app integrations in one ecosystem. When the store is planned properly, Shopify allows a brand to start with a lean setup and then scale into more advanced features such as bundles, subscriptions, upsells, email automation, reviews, landing pages, and performance marketing.
          </p>
          <p>
            Security is another major reason many ecommerce brands choose Shopify. Customers are more careful than ever when entering personal information, payment details, or delivery addresses. Shopify helps reduce risk by providing a secure hosted environment, reliable checkout infrastructure, SSL support, user permissions, and regular platform-level updates. That does not remove the need for careful setup, but it gives the business a safer foundation than many unmanaged ecommerce builds.
          </p>
          <p>
            Scalability matters when a store begins to receive more traffic, more orders, and more operational complexity. A small brand may start with a few products, but growth can quickly bring new collections, seasonal campaigns, flash sales, influencer traffic, wholesale inquiries, and international customers. Shopify is built to handle that kind of growth when the store architecture is clean. Product types, tags, collections, navigation, filters, shipping rules, and apps should be planned with future expansion in mind, not just the first launch.
          </p>
          <p>
            Conversion optimization is where professional Shopify development becomes especially important. A store can look beautiful and still lose sales if visitors cannot understand the offer, compare products, trust the brand, or move through checkout smoothly. M2 Digital Media builds Shopify stores around conversion signals such as strong product hierarchy, benefit-led copy, clear calls to action, mobile usability, trust badges, review placement, fast-loading sections, and clean cart behavior. The goal is to turn traffic into measurable revenue, not just create a nice-looking storefront.
          </p>
          <p>
            For businesses searching for a Shopify website development agency in Pakistan, the right partner should understand both local buying behavior and international ecommerce standards. M2 Digital Media brings that balance through a Lahore-based team, practical ecommerce planning, and experience across web development, Meta Ads, video content, and digital growth strategy. That broader view matters because a Shopify store performs best when design, advertising, content, analytics, and conversion strategy work together.
          </p>
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Our Shopify Development Process
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {shopifyProcess.map((step, index) => (
            <div key={step} className="theme-card bg-white border border-gray-100 rounded-xl p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#02474f] text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="theme-heading font-semibold text-[#02474f] mb-2">{step}</h3>
              <p className="theme-muted text-gray-600 text-sm leading-relaxed">{getShopifyProcessText(step)}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Shopify Features We Deliver
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {shopifyFeatures.map((feature) => (
            <div key={feature} className="theme-card bg-white border border-gray-100 rounded-xl p-5">
              <CheckCircle2 className="w-5 h-5 text-[#ff9702] mb-3" />
              <h3 className="theme-heading font-semibold text-[#02474f]">{feature}</h3>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Industries We Serve
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shopifyIndustries.map((industry) => (
            <div key={industry} className="theme-card bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="theme-heading font-semibold text-[#02474f] mb-2">{industry}</h3>
              <p className="theme-muted text-gray-600 text-sm leading-relaxed">
                Shopify store planning, product structure, mobile design, and conversion flow adapted for {industry.toLowerCase()} brands.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Shopify Case Study
        </h2>
        <div className="theme-card bg-white border border-gray-100 rounded-xl p-6">
          <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">Realistic Placeholder</p>
          <h3 className="theme-heading text-2xl font-bold text-[#02474f] mb-3">Premium Fashion Shopify Store Launch</h3>
          <p className="theme-muted text-gray-600 leading-relaxed mb-5">
            A growing fashion retailer needed a cleaner ecommerce experience with better product discovery, mobile usability, and campaign-ready landing pages. The store was planned around seasonal collections, simple navigation, trust-building product pages, and a smoother checkout journey.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {["+185% revenue growth", "3.2x campaign ROAS", "42% higher add-to-cart rate"].map((result) => (
              <div key={result} className="rounded-xl bg-[#02474f] p-4 text-white">
                <p className="font-semibold text-[#ff9702]">{result}</p>
              </div>
            ))}
          </div>
          <Link href="/our-work" className="mt-6 inline-flex items-center gap-1 text-[#ff9702] font-medium text-sm">
            View Portfolio <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Why Choose M2 Digital Media
        </h2>
        <div className="theme-muted space-y-5 text-gray-600 leading-relaxed">
          <p>
            M2 Digital Media is a Lahore-based digital growth team helping businesses build Shopify stores that are practical, premium, and conversion focused. Our work is shaped around the commercial side of ecommerce: how customers find products, what makes them trust a store, how they move from product page to checkout, and how the brand can continue improving after launch.
          </p>
          <p>
            With 500+ clients served and 700+ projects delivered, our team understands that every store needs more than design. It needs structure, speed, mobile clarity, campaign readiness, and ongoing optimization. We connect Shopify development with related growth services such as <Link href="/services/wordpress-website-designing-development" className="text-[#ff9702] font-semibold">WordPress Development</Link>, <Link href="/services/meta-ads" className="text-[#ff9702] font-semibold">Meta Ads</Link>, and <Link href="/services/video-editing" className="text-[#ff9702] font-semibold">Video Editing</Link> so your digital presence works as one system.
          </p>
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Shopify SEO, CRO, And Growth Support
        </h2>
        <div className="theme-muted space-y-5 text-gray-600 leading-relaxed">
          <p>
            A Shopify store should be built for the way real customers search, compare, trust, and buy. That is why our Shopify development work includes more than theme setup. We think through how collection pages will target search demand, how product pages will answer buyer questions, how internal links will move visitors toward relevant products, and how store content can support both Google search and AI-powered answer engines. For ecommerce brands in Pakistan, this matters because buyers often compare local pricing, delivery options, product trust, payment methods, and after-sales support before placing an order.
          </p>
          <p>
            Shopify SEO starts with the basics: clean page titles, meta descriptions, headings, product descriptions, image alt text, URL structure, schema-friendly content, and fast mobile loading. It also depends on store architecture. If collections are confusing, filters are messy, or products are buried too deep, both users and search engines have a harder time understanding the store. M2 Digital Media plans product and collection structure early so the website is easier to manage, easier to crawl, and easier for customers to use.
          </p>
          <p>
            Conversion rate optimization is treated with the same care. We look at the buying journey from the first visit to checkout: hero sections, product media, size or variant selection, price visibility, shipping information, return policy placement, reviews, trust signals, sticky add-to-cart behavior, cart clarity, and mobile tap targets. Small details can have a large effect on revenue, especially when the store is connected to paid traffic from Meta Ads or short-form video campaigns.
          </p>
          <p>
            After launch, a Shopify store should keep improving. New products, seasonal offers, campaign pages, product videos, customer reviews, and conversion tests can all help the brand grow over time. Our team can support ongoing improvements through store maintenance, landing page updates, campaign creative, analytics review, and performance recommendations. The goal is to give business owners a store that is not only ready to launch, but ready to learn, adapt, and scale.
          </p>
          <p>
            This creates a stronger ecommerce foundation for long-term digital growth.
          </p>
        </div>
      </section>

      <section>
        <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f] mb-5">
          Shopify Development FAQs
        </h2>
        <div className="space-y-4">
          {shopifyFaqs.map((faq) => (
            <div key={faq.question} className="theme-card bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="theme-heading font-semibold text-[#02474f] mb-2">{faq.question}</h3>
              <p className="theme-muted text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function getShopifyProcessText(step: string) {
  const processText: Record<string, string> = {
    Discovery: "We review your products, audience, competitors, sales goals, integrations, and launch requirements before planning the store.",
    "Store Architecture": "We map collections, navigation, filters, product structure, checkout flow, and growth-ready store organization.",
    Design: "We create a premium storefront direction focused on brand trust, mobile usability, product clarity, and conversion flow.",
    Development: "We build the Shopify storefront, theme sections, product templates, app setup, tracking basics, and ecommerce settings.",
    Testing: "We test responsive behavior, product pages, cart, checkout settings, forms, links, speed, and core user journeys.",
    Launch: "We prepare the store for go-live with final checks, domain support, payment review, shipping review, and launch guidance.",
    Optimization: "After launch, we refine the store with performance, CRO, campaign landing pages, content updates, and growth recommendations.",
  }

  return processText[step] ?? ""
}

function getShopifyJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/services/${shopifySlug}#shopify-development-service`,
      name: "Shopify Website Development Agency in Pakistan",
      serviceType: "Shopify website development",
      description:
        "Professional Shopify website development services in Pakistan. Custom Shopify stores built for speed, conversions, secure ecommerce operations, scalability, and long-term growth.",
      url: `${siteUrl}/services/${shopifySlug}`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: ["Pakistan", "Lahore", "UAE", "Saudi Arabia", "United Kingdom", "United States", "Canada"],
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceCurrency: "USD",
        url: `${siteUrl}/get-a-quote`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${siteUrl}/services/${shopifySlug}#faq`,
      mainEntity: shopifyFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ]
}
