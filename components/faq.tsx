"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"
import { homepageFaqs } from "@/lib/schema"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="theme-bg-alt relative isolate overflow-hidden bg-white py-14 text-[#02474f] dark:bg-[#031f25] md:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(2,71,79,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(2,71,79,0.04)_1px,transparent_1px)] bg-[size:36px_36px] opacity-70 dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]" />
      <div className="absolute left-1/2 top-8 -z-10 h-52 w-[min(720px,90vw)] -translate-x-1/2 rounded-full bg-[#ff9702]/0 blur-3xl dark:bg-[#ff9702]/12" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#ff9702]">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-['XSpace',var(--font-poppins),sans-serif] text-3xl font-black leading-tight tracking-normal text-[#02474f] dark:text-white sm:text-4xl lg:text-5xl"
          >
            Questions Before We Build?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-sans text-sm font-medium leading-6 text-[#536f74] dark:text-white/72 sm:text-base">
            Clear answers about websites, ads, support, and working with M2 Digital Media.
          </p>
        </header>

        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {homepageFaqs.map((faq, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`
            const questionId = `faq-question-${index}`

            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-lg border border-[#02474f]/10 bg-white shadow-[0_12px_34px_rgba(2,71,79,0.07)] transition-[border-color,box-shadow,background-color] duration-300 dark:border-white/10 dark:bg-white/[0.055] dark:shadow-[0_18px_44px_rgba(0,0,0,0.22)]"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <h3 itemProp="name">
                  <button
                    id={questionId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-['XSpace',var(--font-poppins),sans-serif] text-base font-black leading-snug text-[#02474f] outline-none transition-colors duration-300 hover:text-[#ff9702] focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#ff9702]/30 dark:text-white dark:hover:text-[#ff9702] sm:px-6 sm:text-lg"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#ff9702] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pt-0 font-sans text-sm font-medium leading-7 text-[#5b7378] dark:text-white/72 sm:px-6" itemProp="text">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
