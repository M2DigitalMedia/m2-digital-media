import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Clock } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { blogPosts } from "@/lib/site-data"
import { getBreadcrumbJsonLd } from "@/lib/schema"

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return {
      title: "Blog Article | M2 Digital Media",
    }
  }

  return {
    title: `${post.title} | M2 Digital Media`,
    description: post.excerpt,
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) notFound()

  const jsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Digital Insight"
        title={post.title}
        highlight=""
        description={post.excerpt}
      />

      <article className="theme-bg-alt bg-white py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="theme-muted flex items-center gap-3 text-sm text-gray-500 mb-8">
            <time dateTime={post.date}>{post.date}</time>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>

          <div className="aspect-[16/9] bg-gradient-to-br from-[#02474f] to-[#035a64] rounded-xl mb-8 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white/20 font-bold text-5xl">Blog</span>
            </div>
          </div>

          <div className="theme-muted space-y-6 text-gray-600 leading-relaxed">
            <p>
              {post.excerpt} For growing brands, the strongest digital systems are built with clear messaging, consistent execution, and a website experience that makes every next step easy.
            </p>
            <p>
              M2 Digital Media approaches each project with strategy first: understand the audience, shape the offer, build clean creative assets, and measure what actually moves the business forward.
            </p>
            <h2 className="theme-heading text-2xl font-bold text-[#02474f]">What Brands Should Focus On</h2>
            <p>
              Strong digital growth comes from aligning content, design, advertising, and search visibility. When those pieces work together, visitors get a clearer reason to trust the brand and take action.
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2 bg-[#ff9702] hover:bg-[#e68600] text-[#02474f] font-semibold px-8 py-3 rounded-full transition-colors"
            >
              Discuss Your Growth
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
