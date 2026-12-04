import { ArrowRight } from 'lucide-react'

const processSteps = [
  {
    id: '01',
    title: 'Consultation',
    description: 'We listen to your ideas, understand your needs, and study the way you live or work.',
    image: '/images/Consultation.png',
    imageAlt: 'Luxury living room consultation concept'
  },
  {
    id: '02',
    title: 'Planning',
    description: 'Our team creates thoughtful layouts, material palettes, and design concepts for approval.',
    image: '/images/Planning.png',
    imageAlt: 'Modern interior planning and material design'
  },
  {
    id: '03',
    title: 'Design & Execution',
    description: 'Every element comes together through precise craftsmanship, coordination, and detailing.',
    image: '/images/design&execution.png',
    imageAlt: 'Premium interior design and execution'
  },
  {
    id: '04',
    title: 'Final Handover',
    description: 'We complete the finishing touches, inspect every detail, and hand over your beautiful space.',
    image: '/images/finalhandover.png',
    imageAlt: 'Completed luxury interior ready for handover'
  }
]

function DesignProcess() {
  return (
    <section
      id="process"
      className="w-full overflow-hidden bg-[#F5F3EF] px-5 py-20 sm:px-8 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 grid items-end gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[3px] text-[#B69B78]">
              Our Design Process
            </p>
            <h2 className="font-serif text-4xl leading-tight text-[#252525] sm:text-5xl lg:text-6xl">
              From vision to
              <span className="italic text-[#B69B78]"> reality.</span>
            </h2>
          </div>

          <p className="max-w-[520px] text-sm leading-7 text-[#77736D] md:justify-self-end sm:text-base">
            A clear, considered process that keeps every detail aligned with your
            lifestyle, taste, and expectations—from first conversation to final handover.
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-[#DED9CF] md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article
              key={step.id}
              className={`group relative border-b border-[#DED9CF] py-8 md:px-5 lg:px-6 ${index === 0 ? 'md:pl-0' : ''} ${index === processSteps.length - 1 ? 'md:pr-0' : ''}`}
            >
              <div className="relative mb-7 overflow-hidden bg-[#EAE7E0]">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-[1.04] sm:h-[320px] lg:h-[290px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/95 font-serif text-lg text-[#252525] shadow-md">
                  {step.id}
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium text-[#252525]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[280px] text-sm leading-7 text-[#77736D]">
                    {step.description}
                  </p>
                </div>

                <ArrowRight
                  size={19}
                  className="mt-1 shrink-0 text-[#B69B78] transition duration-300 group-hover:translate-x-1"
                />
              </div>

              {index < processSteps.length - 1 && (
                <div className="absolute bottom-0 right-0 hidden h-full w-px bg-[#DED9CF] lg:block" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DesignProcess
