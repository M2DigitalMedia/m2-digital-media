"use client"

import { useRef, useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "M2 Digital Media transformed our online presence. Their team is professional, creative, and always delivers results.",
    author: "Ahmad Raza",
    role: "CEO, TechSolutions",
    rating: 5,
  },
  {
    quote: "Their social media strategies boosted our engagement and sales significantly. Highly recommended!",
    author: "Sara Khan",
    role: "Marketing Head, Glow Beauty",
    rating: 5,
  },
  {
    quote: "The website they built for us is stunning, fast, and SEO optimized. Great experience working with them.",
    author: "Usman Tariq",
    role: "Founder, Foodie Hub",
    rating: 5,
  },
  {
    quote: "Excellent communication, on-time delivery, and amazing results. Our go-to digital partner!",
    author: "Ayesha Malik",
    role: "Director, BlueSky Enterprises",
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const mobileTrackRef = useRef<HTMLDivElement>(null)

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current
    if (!track) return

    const nextIndex = Math.round(track.scrollLeft / track.clientWidth)
    setCurrentIndex(Math.min(Math.max(nextIndex, 0), testimonials.length - 1))
  }

  const scrollToTestimonial = (index: number) => {
    const track = mobileTrackRef.current
    if (!track) return

    track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" })
    setCurrentIndex(index)
  }

  return (
    <section id="testimonials" className="theme-bg bg-[#02474f] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#ff9702] font-semibold uppercase tracking-wider text-sm mb-3">
            Testimonials
          </p>
          <h2 className="theme-heading text-3xl md:text-4xl font-bold text-white">
            What Our <span className="text-[#ff9702]">Clients</span> Say
          </h2>
        </div>

        <div className="hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} />
          ))}
        </div>

        <div className="sm:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="-mx-4 flex snap-x snap-mandatory overflow-x-auto scroll-smooth px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Client testimonials carousel"
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="w-full shrink-0 snap-center pr-4 last:pr-0">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToTestimonial(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-6 bg-[#ff9702]" : "w-2 bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <article className="theme-card flex h-full flex-col rounded-2xl bg-white p-6 transition-all">
      <div className="mb-4 flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-[#ff9702] text-[#ff9702]" />
        ))}
      </div>

      <p className="theme-muted mb-6 flex-1 text-sm leading-relaxed text-gray-600">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#02474f] font-bold text-white">
          {testimonial.author[0]}
        </div>
        <div>
          <div className="theme-heading text-sm font-semibold text-[#02474f]">{testimonial.author}</div>
          <div className="theme-muted text-xs text-gray-500">{testimonial.role}</div>
        </div>
      </div>
    </article>
  )
}
