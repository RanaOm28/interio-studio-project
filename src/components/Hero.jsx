import { ArrowUpRight } from 'lucide-react'
import Navbar from './Navbar'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[750px] h-screen
      items-end overflow-hidden bg-cover bg-center
      bg-no-repeat px-5 py-10 sm:px-8 md:px-12 lg:px-16"
      style={{
        backgroundImage: "url('/images/homepage.png')"
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      {/* Hero Content */}
<div className="
  relative z-10
  w-full max-w-[1100px]
  text-white
  mb-8 sm:mb-12 lg:mb-16 xl:mb-20
  lg:ml-8 xl:ml-12
">

  {/* Subtitle */}
  <p className="
    mb-4
    text-[clamp(0.75rem,1vw,1rem)]
    uppercase tracking-[3px]
  ">
    Interior Design Studio
  </p>

  {/* Main Heading */}
  <h1 className="
    max-w-[1000px]
    text-[clamp(2rem,4.5vw,6.5rem)]
    leading-[1.1]
    tracking-tight
    text-balance
  ">
    Elevate your{' '}

    <span className="font-serif italic">
      Interior.
    </span>

    <br />

    Design Experience.
  </h1>

  {/* Description */}
  <p className="
    mt-5
    max-w-[550px]
    text-[clamp(0.95rem,1.2vw,1.2rem)]
    leading-relaxed
    text-white/80
  ">
    Optimizing the layout to enhance functionality
    and flow within a space. Creating beautiful
    interiors that reflect your lifestyle.
  </p>

  {/* Button */}
  <a
    href="#contact"
    className="
      mt-7 inline-flex items-center gap-3
      rounded-full bg-white px-6 py-3
      text-sm font-medium text-black
      transition hover:bg-[#C6A77D]
    "
  >
    Contact Us
    <ArrowUpRight size={17} />
  </a>

</div>

    </section>
  )
}

export default Hero
