import { blogPosts, services } from "@/lib/site-data"

export const siteUrl = "https://m2digitalmedia.com"

export const homepageFaqs = [
  {
    question: "How much does a Shopify website cost?",
    answer:
      "Shopify website pricing depends on the number of pages, product setup, custom design requirements, app integrations, and conversion features. M2 Digital Media provides a clear quote after understanding your store goals, product catalog, and launch timeline.",
  },
  {
    question: "How long does website development take?",
    answer:
      "Most business websites take 2 to 6 weeks, while Shopify and larger WordPress builds can take longer depending on content, features, approvals, and integrations. M2 Digital Media shares a practical timeline before work begins.",
  },
  {
    question: "Do you provide Meta Ads management?",
    answer:
      "Yes. M2 Digital Media manages Facebook and Instagram ad campaigns including strategy, audience planning, campaign setup, creative direction, tracking, testing, and ongoing optimization focused on leads, sales, or growth goals.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. M2 Digital Media works with clients across different countries and time zones through clear communication, organized milestones, and remote collaboration from kickoff to delivery.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "M2 Digital Media works with ecommerce, fashion, healthcare, education, real estate, local services, coaches, consultants, and growing B2B brands. The approach adapts to each business model, audience, and conversion path.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. M2 Digital Media offers ongoing support for website updates, landing pages, performance improvements, campaign assets, ad management, and content changes so your digital presence keeps improving after launch.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. M2 Digital Media can redesign an existing website to improve trust, speed, mobile experience, conversion flow, SEO structure, and brand presentation while preserving what already works for the business.",
  },
  {
    question: "Do you offer video editing services?",
    answer:
      "Yes. M2 Digital Media edits short-form videos, reels, ads, product videos, testimonials, launch content, and branded social media assets with clean pacing, captions, hooks, and platform-ready formatting.",
  },
  {
    question: "What makes M2 Digital Media different?",
    answer:
      "M2 Digital Media focuses on business outcomes, not just attractive visuals. Every website, ad campaign, and creative asset is shaped around clarity, trust, performance, and measurable growth.",
  },
  {
    question: "How do I get started?",
    answer:
      "Start by requesting a quote or sharing your project goals. M2 Digital Media will review your needs, recommend the best next step, outline the scope, and provide a clear plan before moving forward.",
  },
]

const serviceSchemaMap: Record<string, { name: string; description: string; serviceType: string }> = {
  "shopify-website-designing-development": {
    name: "Shopify Development",
    description:
      "Conversion-focused Shopify store design and development for ecommerce brands that need fast, responsive storefronts, clean product architecture, app guidance, and sales-focused shopping flows.",
    serviceType: "Shopify ecommerce website development",
  },
  "wordpress-website-designing-development": {
    name: "WordPress Development",
    description:
      "Modern WordPress website design and development with SEO-ready structure, responsive layouts, fast performance, and flexible content management for growing businesses.",
    serviceType: "WordPress website design and development",
  },
  "meta-ads": {
    name: "Meta Ads",
    description:
      "Facebook and Instagram advertising strategy, campaign setup, audience targeting, creative direction, tracking, testing, and performance optimization for leads, sales, and growth.",
    serviceType: "Meta Ads management",
  },
  "video-editing": {
    name: "Video Editing",
    description:
      "Social media video editing for reels, ads, product videos, testimonials, branded launch content, captions, pacing, and platform-ready creative assets.",
    serviceType: "Video editing services",
  },
}

export function getGlobalJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "M2 Digital Media",
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    email: "info@m2digitalmedia.com",
    telephone: "+92 123 4567890",
    description:
      "M2 Digital Media is a Lahore-based social media agency and digital growth partner helping businesses with Shopify development, WordPress development, Meta Ads, video editing, conversion optimization, and online growth strategy.",
    foundingDate: "2018",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    areaServed: ["Pakistan", "UAE", "Saudi Arabia", "United Kingdom", "United States", "Canada"],
    knowsAbout: ["Social Media Management", "Shopify Development", "WordPress Development", "Meta Ads", "Video Editing", "Conversion Optimization", "Digital Growth Strategy"],
  }

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#localbusiness`,
    name: "M2 Digital Media",
    url: siteUrl,
    image: `${siteUrl}/icon.svg`,
    priceRange: "$$",
    parentOrganization: { "@id": `${siteUrl}/#organization` },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.5204,
      longitude: 74.3587,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: ["Lahore", "Pakistan", "UAE", "Saudi Arabia", "United Kingdom", "United States", "Canada"],
    makesOffer: services.map((service) => ({ "@id": `${siteUrl}/services/${service.slug}#service` })),
  }

  const serviceSchemas = services.map((service) => {
    const mapped = serviceSchemaMap[service.slug]

    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/services/${service.slug}#service`,
      name: mapped?.name ?? service.title,
      serviceType: mapped?.serviceType ?? service.title,
      description: mapped?.description ?? service.summary,
      url: `${siteUrl}/services/${service.slug}`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: ["Pakistan", "UAE", "Saudi Arabia", "United Kingdom", "United States", "Canada"],
      audience: {
        "@type": "Audience",
        audienceType: "Businesses, ecommerce brands, service companies, startups, and growing teams",
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceCurrency: "USD",
        url: `${siteUrl}/get-a-quote`,
      },
    }
  })

  return [organization, localBusiness, ...serviceSchemas]
}

export function getHomepageFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: homepageFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  }
}

export function getBlogPostName(slug: string) {
  return blogPosts.find((post) => post.slug === slug)?.title ?? "Blog Article"
}

export function getServiceName(slug: string) {
  return services.find((service) => service.slug === slug)?.title ?? "Service"
}
