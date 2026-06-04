import { Users, Briefcase, Clock, ThumbsUp } from "lucide-react"

export function Stats() {
  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Briefcase, value: "700+", label: "Projects Completed" },
    { icon: Clock, value: "10+", label: "Years of Experience" },
    { icon: ThumbsUp, value: "98%", label: "Client Satisfaction" },
  ]

  return (
    <section className="bg-[#ff9702] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-full bg-[#02474f]/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-[#02474f]" />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#02474f]">{stat.value}</div>
                <div className="text-[#02474f]/70 text-xs md:text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
