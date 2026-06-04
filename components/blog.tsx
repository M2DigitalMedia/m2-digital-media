import { ArrowRight, Clock } from "lucide-react"
import Link from "next/link"
import { blogPosts } from "@/lib/site-data"

export function Blog() {
  return (
    <section id="blog" className="theme-bg-alt bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
              From Our Blog
            </p>
            <h2 className="theme-heading text-3xl md:text-4xl font-bold text-[#02474f]">
              Latest <span className="text-[#ff9702]">Insights</span> & Updates
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#ff9702] hover:text-[#e68600] font-medium transition-colors"
          >
            View All Blogs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.title}
              href={`/blog/${post.slug}`}
              className="theme-card group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="aspect-[4/3] bg-gradient-to-br from-[#02474f] to-[#035a64] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/20 font-bold text-4xl">Blog</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="theme-muted flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="theme-heading font-semibold text-[#02474f] group-hover:text-[#ff9702] transition-colors leading-snug">
                  {post.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
