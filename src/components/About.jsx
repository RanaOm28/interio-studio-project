import { ArrowUpRight } from 'lucide-react'

function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#F5F3EF] px-5 py-20 sm:px-8 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Left Image */}
        <div className="relative">
          <img
            src="/images/About.jpg"
            alt="Modern interior living room"
            className="h-[400px] w-full object-contain sm:h-[500px] lg:h-[600px]"
          />

          <div className="absolute -bottom-6 right-5 bg-[#B69B78] px-7 py-5 text-white sm:right-8">
            <p className="font-serif text-4xl">10+</p>
            <p className="mt-1 text-xs tracking-wider">
              YEARS OF EXPERIENCE
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="pt-5 lg:pt-0">

          <p className="mb-5 text-xs uppercase tracking-[3px] text-[#B69B78]">
            About Our Studio
          </p>

          <h2 className="max-w-[600px] font-serif text-4xl leading-tight text-[#252525] sm:text-5xl lg:text-6xl">
            Creating spaces that
            <span className="italic text-[#B69B78]"> inspire </span>
            everyday living.
          </h2>

          <p className="mt-7 max-w-[550px] text-sm leading-8 text-[#66635E] sm:text-base">
            At Interio, we believe every space has a story to tell.
            Our approach combines creativity, functionality, and
            attention to detail to create interiors that reflect
            your personality and lifestyle.
          </p>

          <p className="mt-4 max-w-[550px] text-sm leading-8 text-[#66635E] sm:text-base">
            From thoughtful planning to the final finishing touches,
            we transform ordinary spaces into beautiful experiences.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#B69B78] pb-2 text-sm font-medium text-[#252525] transition hover:gap-5"
          >
            Discover More
            <ArrowUpRight size={18} />
          </a>

        </div>
      </div>
    </section>
  )
}

export default About