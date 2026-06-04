import type { Metadata } from "next"
import { AboutPageContent } from "@/components/about-page-content"
import { getBreadcrumbJsonLd, siteUrl } from "@/lib/schema"

export const metadata: Metadata = {
  title: "About M2 Digital Media | Social Media Agency in Lahore",
  description:
    "Meet M2 Digital Media, a Lahore-based virtual social media agency helping local and international businesses grow through Meta Ads, Shopify, WordPress, content, and digital strategy.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About M2 Digital Media | Social Media Growth, Websites & Paid Ads",
    description:
      "Learn how M2 Digital Media grew from freelance roots into a trusted virtual agency for social media management, Meta Ads, Shopify, WordPress, and digital growth.",
    url: `${siteUrl}/about`,
    siteName: "M2 Digital Media",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About M2 Digital Media | Social Media Agency in Lahore",
    description:
      "M2 Digital Media helps businesses grow through social media management, Shopify, WordPress, Meta Ads, conversion optimization, and digital strategy.",
  },
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/about#person-mohayee-ahmed`,
    name: "Mohayee Ahmed",
    jobTitle: "Founder & Growth Strategist",
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    knowsAbout: ["Shopify Development", "WordPress Development", "Meta Ads", "Conversion Optimization", "Growth Strategy"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "Pakistan",
    },
  },
  getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About M2 Digital Media", path: "/about" },
  ]),
]

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageContent />
    </>
  )
}
