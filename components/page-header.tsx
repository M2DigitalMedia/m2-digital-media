type PageHeaderProps = {
  eyebrow: string
  title: string
  highlight: string
  description: string
}

export function PageHeader({ eyebrow, title, highlight, description }: PageHeaderProps) {
  return (
    <section className="theme-bg bg-[#02474f] pt-28 md:pt-32 pb-12 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
            {eyebrow}
          </p>
          <h1 className="theme-heading text-3xl md:text-5xl font-bold text-white leading-tight">
            {title} <span className="text-[#ff9702]">{highlight}</span>
          </h1>
          <p className="theme-muted mt-5 text-white/70 text-base md:text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
