"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { services } from "@/lib/site-data"

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Our Work", href: "/our-work" },
  { label: "Blog", href: "/blog" },
]

const serviceLabels: Record<string, string> = {
  "shopify-website-designing-development": "Shopify Website Development",
  "wordpress-website-designing-development": "WordPress Website Development",
  "meta-ads": "Meta Ads",
  "video-editing": "Video Editing",
}

const THEME_STORAGE_KEY = "m2-theme"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [hasLoadedPreference, setHasLoadedPreference] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    setIsDarkMode(window.localStorage.getItem(THEME_STORAGE_KEY) === "dark")
    setHasLoadedPreference(true)
  }, [])

  useEffect(() => {
    if (!hasLoadedPreference) return

    const theme = isDarkMode ? "dark" : "light"
    document.documentElement.classList.toggle("dark", isDarkMode)
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    window.dispatchEvent(new CustomEvent("m2-theme-change", { detail: { theme, dark: isDarkMode } }))
  }, [hasLoadedPreference, isDarkMode])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : ""

    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 left-0 right-0 z-50 -mb-[56px] px-3 pt-3 sm:px-4 md:-mb-[76px]">
      <AnimatePresence>
        {isDarkMode && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 hidden md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              className="absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-[#ff9702]/10 blur-3xl"
              animate={{ x: [0, -24, 0], y: [0, 18, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-20 left-[12%] h-80 w-80 rounded-full bg-[#035a64]/20 blur-3xl"
              animate={{ x: [0, 28, 0], y: [0, -18, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="theme-nav cinematic-navbar relative max-w-7xl mx-auto rounded-full border border-white/10 bg-[#02474f]/88 shadow-2xl shadow-black/15 backdrop-blur-xl">
        <div className="relative z-20 flex h-14 md:h-16 items-center justify-between px-3 sm:px-4 lg:px-5">
          <Link href="/" className="group/logo flex items-center overflow-hidden rounded-full" aria-label="M2 Digital Media home">
            <span className="cinematic-logo-mark flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ff9702] text-[#02474f] text-lg font-bold shadow-lg shadow-[#ff9702]/20 transition-transform duration-300 group-hover/logo:scale-105">
              M2
            </span>
            <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-500 ease-out group-hover/logo:ml-3 group-hover/logo:max-w-40 group-hover/logo:opacity-100">
              <span className="theme-nav-text block text-white font-bold text-base leading-tight">Digital Media</span>
              <span className="block text-[#ff9702] font-light text-[10px] uppercase tracking-[0.24em] leading-tight">M2</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div key={item.label} className="group/services relative">
                  <Link
                    href={item.href}
                    className={`cinematic-nav-link flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      isActive(item.href)
                        ? "bg-white/10 text-[#ff9702]"
                        : "theme-nav-text text-white/85 hover:bg-white/10 hover:text-[#ff9702]"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover/services:rotate-180" />
                  </Link>

                  <div className="invisible absolute left-1/2 top-full w-[min(980px,calc(100vw-2rem))] -translate-x-1/2 translate-y-3 pt-4 opacity-0 transition-all duration-300 group-hover/services:visible group-hover/services:translate-y-0 group-hover/services:opacity-100">
                    <div className="theme-surface overflow-hidden rounded-3xl border border-white/10 bg-[#02474f]/95 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl">
                      <div className="grid grid-cols-4 gap-2">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="theme-surface-soft cinematic-service-card group/card rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff9702]/40 hover:bg-white/[0.08]"
                          >
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg shadow-black/10 transition-transform duration-300 group-hover/card:scale-105">
                              {service.icon}
                            </div>
                            <h3 className="theme-heading text-sm font-semibold leading-snug text-white">
                              {serviceLabels[service.slug]}
                            </h3>
                            <p className="theme-muted mt-2 line-clamp-3 text-xs leading-relaxed text-white/60">
                              {service.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`cinematic-nav-link rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive(item.href)
                      ? "bg-white/10 text-[#ff9702]"
                      : "theme-nav-text text-white/85 hover:bg-white/10 hover:text-[#ff9702]"
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDarkMode((value) => !value)}
              className={`group/toggle flex h-8 w-[58px] items-center rounded-full border p-1 transition-all duration-500 ease-out ${
                isDarkMode
                  ? "border-white/15 bg-black/70"
                  : "border-[#02474f]/15 bg-white shadow-lg shadow-[#02474f]/10"
              }`}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
            >
              <motion.span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${isDarkMode ? "bg-white text-[#02474f]" : "bg-black text-white"}`}
                animate={{ x: isDarkMode ? 0 : 26 }}
                transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.8 }}
              >
                {isDarkMode ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              </motion.span>
            </button>
            <Link
              href="/get-a-quote"
              className="cinematic-cta group/cta inline-flex items-center gap-2 rounded-full bg-[#ff9702] px-5 py-2.5 text-sm font-semibold text-[#02474f] shadow-lg shadow-[#ff9702]/20 transition-all duration-300 hover:bg-[#e68600] hover:shadow-xl hover:shadow-[#ff9702]/30"
            >
              Let&apos;s Talk Business
              <ArrowRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-1" />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setIsDarkMode((value) => !value)}
              className={`group/toggle flex h-8 w-[58px] items-center rounded-full border p-1 transition-all duration-500 ease-out ${
                isDarkMode
                  ? "border-white/15 bg-black/70"
                  : "border-[#02474f]/15 bg-white shadow-lg shadow-[#02474f]/10"
              }`}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
            >
              <motion.span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${isDarkMode ? "bg-white text-[#02474f]" : "bg-black text-white"}`}
                animate={{ x: isDarkMode ? 0 : 26 }}
                transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.8 }}
              >
                {isDarkMode ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              </motion.span>
            </button>

            <button
              className={`theme-nav-text flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:bg-white/10 ${
                isMenuOpen ? "bg-white/10" : ""
              }`}
              onClick={() => setIsMenuOpen((value) => !value)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="theme-bg cinematic-mobile-panel fixed inset-0 z-30 overflow-y-auto bg-[#02474f] px-5 pt-5 pb-6 lg:hidden"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="mb-4 flex items-center justify-end">
              <button
                type="button"
                className="theme-nav-text flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition-colors hover:bg-white/15"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex min-h-[calc(100svh-6.75rem)] flex-col">
              <div className="space-y-1.5">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`block rounded-2xl px-5 py-3.5 text-2xl font-semibold transition-colors ${
                      isActive(item.href)
                        ? "bg-white/10 text-[#ff9702]"
                        : "theme-heading text-white hover:bg-white/10"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-6">
                <p className="px-5 text-[#ff9702] text-xs font-semibold uppercase tracking-wider">Services</p>
                <div className="mt-3 grid gap-2.5">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="theme-surface-soft flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                        {service.icon}
                      </span>
                      <span>
                        <span className="theme-heading block font-semibold text-white">{serviceLabels[service.slug]}</span>
                        <span className="theme-muted mt-1 block text-sm text-white/60">{service.description}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/get-a-quote"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#ff9702] px-6 py-4 text-[#02474f] text-lg font-semibold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Let&apos;s Talk Business
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
