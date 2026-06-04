import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/our-work" },
    { label: "Blog", href: "/blog" },
  ],
  services: [
    { label: "Shopify Website Designing & Dev", href: "/services/shopify-website-designing-development" },
    { label: "WordPress Website Designing & Dev", href: "/services/wordpress-website-designing-development" },
    { label: "Meta Ads", href: "/services/meta-ads" },
    { label: "Video Editing", href: "/services/video-editing" },
  ],
  contact: [
    { label: "+92 123 4567890", href: "tel:+921234567890", icon: "phone" },
    { label: "info@m2digitalmedia.com", href: "mailto:info@m2digitalmedia.com", icon: "email" },
    { label: "123, Digital Street, Lahore, Pakistan", href: "#", icon: "location" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function Footer() {
  return (
    <footer className="theme-footer bg-[#ff9702]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                <div className="footer-brand-mark bg-[#02474f] text-[#ff9702] font-bold text-lg px-2 py-1 rounded">
                  M2
                </div>
                <div className="ml-2">
                  <span className="text-[#02474f] font-bold text-lg">Digital</span>
                  <span className="text-[#02474f]/70 font-light text-xs block -mt-1">MEDIA</span>
                </div>
              </div>
            </Link>
            <p className="text-[#02474f]/80 text-sm mb-4">
              M2 Digital Media is your all-in-one digital partner for social media, web development, SEO, and online growth.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-social w-9 h-9 rounded-full bg-[#02474f] flex items-center justify-center text-[#ff9702] hover:bg-[#035a64] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[#02474f] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#02474f]/80 hover:text-[#02474f] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-[#02474f] mb-4">Our Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#02474f]/80 hover:text-[#02474f] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-[#02474f] mb-4">Contact Info</h4>
            <ul className="space-y-3">
              {footerLinks.contact.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <span className="text-[#02474f]">
                    {item.icon === "phone" && (
                      <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    )}
                    {item.icon === "email" && (
                      <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    )}
                    {item.icon === "location" && (
                      <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                  </span>
                  <a
                    href={item.href}
                    className="text-sm text-[#02474f]/80 hover:text-[#02474f] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-semibold text-[#02474f] text-sm mb-3">Newsletter</h5>
              <p className="text-[#02474f]/70 text-xs mb-3">Subscribe to get updates and latest offers.</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm bg-white rounded-l-lg border-0 focus:ring-2 focus:ring-[#02474f] text-[#02474f]"
                />
                <button className="bg-[#02474f] text-[#ff9702] px-4 py-2 rounded-r-lg hover:bg-[#035a64] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[#02474f]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#02474f]/80">
            © {new Date().getFullYear()} M2 Digital Media. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-sm text-[#02474f]/80 hover:text-[#02474f] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-[#02474f]/40">|</span>
            <Link
              href="#"
              className="text-sm text-[#02474f]/80 hover:text-[#02474f] transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
