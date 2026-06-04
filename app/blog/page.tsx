import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { blogPosts } from "@/lib/site-data"
import { getBreadcrumbJsonLd } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Blog | M2 Digital Media",
  description: "Read digital marketing, web design, SEO, and content growth insights from M2 Digital Media.",
}

export default function BlogPage() {
  const jsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="From Our Blog"
        title="Digital Growth"
        highlight="Insights"
        description="SEO-friendly articles on social media, website strategy, content, and brand growth."
      />

      <section className="theme-bg-alt bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="theme-card group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#02474f] to-[#035a64] relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white/20 font-bold text-4xl">Blog</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="theme-muted flex items-center gap-3 text-xs text-gray-500 mb-3">
                      <time dateTime={post.date}>{post.date}</time>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="theme-heading font-semibold text-xl text-[#02474f] group-hover:text-[#ff9702] transition-colors leading-snug mb-3">
                      {post.title}
                    </h2>
                    <p className="theme-muted text-gray-500 text-sm leading-relaxed mb-5">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[#ff9702] font-medium text-sm group-hover:gap-2 transition-all">
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
