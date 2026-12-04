import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="absolute top-15 left-1/2 -translate-x-1/2
    z-20 w-[92%] md:w-[85%]
    rounded-4xl border border-white/30
    bg-white/20 px-5 py-3
    text-white backdrop-blur-md">

      {/* Navbar Top */}
      <div className="flex items-center justify-between">

        {/* Logo */}
        <div className="text-lg font-semibold tracking-widest">
          ✦ INTERIO
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-5 text-sm">

          <a href="#home" className="hover:text-[#D8B98E]">
            Home
          </a>

          <span className="text-white/40">|</span>

          <a href="#about" className="hover:text-[#D8B98E]">
            About
          </a>

          <span className="text-white/40">|</span>

          <a href="#services" className="hover:text-[#D8B98E]">
            Services
          </a>

          <span className="text-white/40">|</span>

          <a href="#process" className="hover:text-[#D8B98E]">
            Projects
          </a>

          <span className="text-white/40">|</span>

          <a href="#reviews" className="hover:text-[#D8B98E]">
            Reviews
          </a>

        </div>

        {/* Desktop Contact Button */}
        <a
          href="#contact"
          className="hidden md:flex items-center gap-2
          rounded-full bg-white px-5 py-2
          text-sm text-black transition
          hover:bg-[#D8B98E]"
        >
          Contact Us
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>

      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5
        pt-6 pb-4 text-sm">

          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#process" onClick={closeMenu}>
            Projects
          </a>

          <a href="#reviews" onClick={closeMenu}>
            Reviews
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="flex items-center justify-center gap-2
            rounded-full bg-white px-5 py-3 text-black"
          >
            Contact Us
            <ArrowUpRight size={16} />
          </a>

        </div>
      )}

    </nav>
  )
}

export default Navbar