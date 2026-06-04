import { Target, Palette, Zap, Users } from "lucide-react"

export function WhyChooseUs() {
  const features = [
    { icon: Target, title: "Result Driven Strategies" },
    { icon: Palette, title: "Creative & Modern Design" },
    { icon: Zap, title: "SEO & Speed Optimized" },
    { icon: Users, title: "Dedicated Expert Team" },
  ]

  return (
    <section className="theme-bg bg-[#02474f] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
              Why Choose Us
            </p>
            <h2 className="theme-heading text-3xl md:text-4xl font-bold text-white leading-tight">
              We Don&apos;t Just Build Websites, We Build Your Online{" "}
              <span className="text-[#ff9702]">Success</span>
            </h2>
            <p className="theme-muted mt-4 text-white/70">
              At M2 Digital Media, we combine creativity, technology, and strategy to deliver measurable results.
            </p>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="theme-surface rounded-xl p-6 text-center hover:bg-[#046d7a] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 mx-auto flex items-center justify-center mb-3">
                  <feature.icon className="theme-heading w-6 h-6 text-white" />
                </div>
                <h3 className="theme-heading text-white font-medium text-sm">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
