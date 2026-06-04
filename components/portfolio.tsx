"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin, TrendingUp } from "lucide-react"
import { useMemo, useState } from "react"
import { portfolioCategories, projects } from "@/lib/site-data"

type PortfolioProps = {
  showHeader?: boolean
  showSectionCta?: boolean
  className?: string
}

export function Portfolio({ showHeader = true, showSectionCta = true, className = "" }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.service === activeCategory),
    [activeCategory],
  )

  return (
    <section
      id="portfolio"
      className={`theme-bg-alt relative isolate overflow-hidden bg-white py-14 text-[#02474f] dark:bg-[#031f25] md:py-18 ${className}`}
      aria-labelledby={showHeader ? "portfolio-heading" : undefined}
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(2,71,79,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(2,71,79,0.04)_1px,transparent_1px)] bg-[size:38px_38px] opacity-70 dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]" />
      <div className="absolute right-0 top-10 -z-10 h-56 w-56 rounded-full bg-[#ff9702]/0 blur-3xl dark:bg-[#ff9702]/12" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="mb-8 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#ff9702]">
                OUR WORK
              </p>
              <h2
                id="portfolio-heading"
                className="font-['XSpace',var(--font-poppins),sans-serif] text-3xl font-black leading-tight tracking-normal text-[#02474f] dark:text-white sm:text-4xl lg:text-5xl"
              >
                Some Of Our Recent Work
              </h2>
              <p className="mt-3 font-sans text-sm font-medium leading-6 text-[#536f74] dark:text-white/72 sm:text-base">
                Real projects. Real results. Real business growth.
              </p>
            </div>

            <PortfolioFilters activeCategory={activeCategory} onChange={setActiveCategory} />
          </div>
        )}

        {!showHeader && (
          <div className="mb-8">
            <PortfolioFilters activeCategory={activeCategory} onChange={setActiveCategory} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group/case flex h-full flex-col overflow-hidden rounded-lg border border-[#02474f]/10 bg-white shadow-[0_14px_40px_rgba(2,71,79,0.08)] transition-[transform,box-shadow,border-color] duration-300 ease-out dark:border-white/10 dark:bg-white/[0.055] dark:shadow-[0_18px_46px_rgba(0,0,0,0.24)] lg:hover:-translate-y-1 lg:hover:border-[#ff9702]/35 lg:hover:shadow-[0_24px_62px_rgba(2,71,79,0.14)] dark:lg:hover:border-[#ff9702]/45 dark:lg:hover:shadow-[0_24px_62px_rgba(0,0,0,0.34),0_0_28px_rgba(255,151,2,0.12)]"
              itemScope
              itemType="https://schema.org/CreativeWork"
            >
              <Link href={project.caseStudyLink} className="block outline-none focus-visible:ring-4 focus-visible:ring-[#ff9702]/30">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#02474f]">
                  <Image
                    src={project.featuredImage}
                    alt={`${project.title} project screenshot`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-92 transition-transform duration-500 ease-out lg:group-hover/case:scale-[1.045]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02474f]/78 via-[#02474f]/16 to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#02474f]">
                      {project.industry}
                    </span>
                    <span className="rounded-full bg-[#ff9702] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#02474f]">
                      {project.service}
                    </span>
                  </div>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-[#6b7f83] dark:text-white/58">
                  <MapPin className="h-3.5 w-3.5 text-[#ff9702]" aria-hidden="true" />
                  <span itemProp="locationCreated">{project.location}</span>
                </div>

                <h3
                  className="font-['XSpace',var(--font-poppins),sans-serif] text-xl font-black leading-snug text-[#02474f] dark:text-white"
                  itemProp="headline"
                >
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-6 text-[#597176] dark:text-white/70" itemProp="description">
                  {project.description}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-2 border-y border-[#02474f]/10 py-4 dark:border-white/10">
                  {project.results.map((result) => (
                    <div key={result} className="rounded-md bg-[#f3f8f9] px-3 py-2 dark:bg-white/[0.055]">
                      <dt className="sr-only">Result metric</dt>
                      <dd className="flex items-center gap-1.5 text-sm font-black text-[#02474f] dark:text-white">
                        <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#ff9702]" aria-hidden="true" />
                        <span itemProp="award">{result}</span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={project.caseStudyLink}
                  className="mt-5 inline-flex items-center gap-2 self-start text-sm font-black text-[#02474f] outline-none transition-[gap,color,transform] duration-300 hover:gap-3 focus-visible:rounded-sm focus-visible:ring-4 focus-visible:ring-[#ff9702]/30 dark:text-white lg:group-hover/case:text-[#ff9702]"
                  aria-label={`View case study for ${project.title}`}
                >
                  View Case Study
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 lg:group-hover/case:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {showSectionCta && (
          <div className="mt-9 text-center">
            <Link
              href="/our-work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff9702] px-7 py-3 text-sm font-black text-[#02474f] shadow-[0_14px_34px_rgba(255,151,2,0.22)] transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#e68600] hover:shadow-[0_18px_42px_rgba(255,151,2,0.28)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff9702]/30"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

function PortfolioFilters({
  activeCategory,
  onChange,
}: {
  activeCategory: string
  onChange: (category: string) => void
}) {
  return (
    <div className="flex max-w-full flex-wrap gap-2" aria-label="Filter portfolio projects">
      {portfolioCategories.map((category) => {
        const isActive = activeCategory === category

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff9702]/30 ${
              isActive
                ? "border-[#02474f] bg-[#02474f] text-white shadow-[0_10px_24px_rgba(2,71,79,0.18)] dark:border-[#ff9702] dark:bg-[#ff9702] dark:text-[#02474f]"
                : "border-[#02474f]/12 bg-white text-[#536f74] hover:-translate-y-0.5 hover:border-[#ff9702]/45 hover:text-[#02474f] dark:border-white/12 dark:bg-white/[0.055] dark:text-white/70 dark:hover:border-[#ff9702]/45 dark:hover:text-white"
            }`}
            aria-pressed={isActive}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
