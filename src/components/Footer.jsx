import { useState } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  CircleUserRound,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Our Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'About', href: '#about' }
]

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer id="contact" className="overflow-hidden bg-[#24231F] text-white">
      {/* Project CTA */}
      <div className="border-b border-white/10 px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[3px] text-[#C6A77D]">
              Start a Conversation
            </p>
            <h2 className="max-w-[760px] font-serif text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Let’s create a space
              <span className="italic text-[#C6A77D]"> that feels like you.</span>
            </h2>
          </div>

          <a
            href="mailto:hello@interio.com"
            className="group flex shrink-0 items-center gap-4 rounded-full border border-[#C6A77D] px-6 py-4 text-sm transition hover:bg-[#C6A77D] hover:text-[#24231F]"
          >
            Discuss Your Project
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C6A77D] text-[#24231F] transition group-hover:bg-[#24231F] group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="px-5 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-16">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.65fr_0.9fr_1.2fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3 text-lg font-semibold tracking-[0.24em] text-white">
              ✦ INTERIO
            </a>

            <p className="mt-6 max-w-[330px] text-sm leading-7 text-white/55">
              Thoughtful interiors shaped around the people who live and work within them.
              Creating timeless, personal spaces with precision and purpose.
            </p>

            <div className="mt-7 flex gap-3">
              {[
                { label: 'Instagram', icon: Camera, href: '#' },
                { label: 'Facebook', icon: CircleUserRound, href: '#' },
                { label: 'LinkedIn', icon: Briefcase, href: '#' }
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#C6A77D] hover:bg-[#C6A77D] hover:text-[#24231F]"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[2.5px] text-[#C6A77D]">Explore</h3>
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition hover:translate-x-1 hover:text-[#C6A77D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[2.5px] text-[#C6A77D]">Contact</h3>
            <ul className="space-y-5 text-sm text-white/65">
              <li>
                <a href="tel:+919876543210" className="flex items-start gap-3 transition hover:text-white">
                  <Phone size={17} className="mt-0.5 shrink-0 text-[#C6A77D]" />
                  <span>+91 98765 43210</span>
                </a>
              </li>
              <li>
                <a href="mailto:hello@interio.com" className="flex items-start gap-3 transition hover:text-white">
                  <Mail size={17} className="mt-0.5 shrink-0 text-[#C6A77D]" />
                  <span>hello@interio.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#C6A77D]" />
                <span>Ahmedabad, Gujarat, India</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[2.5px] text-[#C6A77D]">Studio Journal</h3>
            <p className="text-sm leading-7 text-white/55">
              Receive design inspiration, studio updates, and insights for creating a beautiful home.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 flex border-b border-white/25 pb-3">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                required
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/35"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="ml-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#C6A77D] text-[#24231F] transition hover:bg-white"
              >
                <Send size={16} />
              </button>
            </form>

            {subscribed && (
              <p className="mt-3 text-xs text-[#C6A77D]">Thank you — you’re on the list.</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Interio Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">Privacy Policy</a>
            <a href="#" className="transition hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
