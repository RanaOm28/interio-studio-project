import {
  Award,
  Clock3,
  Gem,
  PenTool,
  ArrowUpRight
} from 'lucide-react'

const features = [
  {
    id: 1,
    icon: PenTool,
    number: '01',
    title: 'Creative Design',
    description: 'Unique concepts and thoughtful details tailored to your space and lifestyle.'
  },
  {
    id: 2,
    icon: Award,
    number: '02',
    title: 'Expert Team',
    description: 'Experienced interior professionals guiding every stage with care and precision.'
  },
  {
    id: 3,
    icon: Gem,
    number: '03',
    title: 'Quality Materials',
    description: 'Premium materials and refined finishes selected for lasting beauty and performance.'
  },
  {
    id: 4,
    icon: Clock3,
    number: '04',
    title: 'On-Time Delivery',
    description: 'Clear planning and reliable project management to keep every promise on schedule.'
  }
]

function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="w-full overflow-hidden bg-[#F5F3EF] px-5 py-20 text-[#252525] sm:px-8 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

        {/* Premium Image Composition */}
        <div className="relative mx-auto w-full max-w-[600px] lg:mx-0">
          <div className="relative overflow-hidden">
            <img
              src="/images/whychoseus.png"
              alt="Premium interior designed by Interio"
              className="h-[460px] w-full object-cover sm:h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          </div>

          <div className="absolute bottom-8 right-0 bg-white px-6 py-5 text-[#252525] shadow-2xl sm:-right-6 sm:px-8 sm:py-6">
            <p className="font-serif text-4xl sm:text-5xl">10+</p>
            <p className="mt-1 text-[10px] uppercase tracking-[2px] text-[#77736D]">
              Years of excellence
            </p>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="mb-5 text-xs uppercase tracking-[3px] text-[#B69B78]">
            Why Choose Us
          </p>

          <h2 className="max-w-[700px] font-serif text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            Thoughtful design.
            <span className="italic text-[#B69B78]"> Exceptional results.</span>
          </h2>

          <p className="mt-6 max-w-[620px] text-sm leading-7 text-[#77736D] sm:text-base">
            We combine creative vision with precise execution, creating spaces that feel
            beautiful today and remain timeless for years to come.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <article
                  key={feature.id}
                  className="group relative border border-[#E2DED6] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:bg-[#24231F] hover:shadow-xl sm:p-7"
                >
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F3EF] text-[#B69B78] transition duration-300 group-hover:bg-[#B69B78] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>
                    <span className="font-serif text-xl italic text-[#B69B78]/45">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-[#252525] transition group-hover:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-[260px] text-sm leading-6 text-[#77736D] transition group-hover:text-white/70">
                    {feature.description}
                  </p>

                  <ArrowUpRight
                    size={18}
                    className="absolute bottom-6 right-6 text-[#B69B78] opacity-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </article>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
