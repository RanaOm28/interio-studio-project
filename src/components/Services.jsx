import {
  House,
  Building2,
  Lightbulb,
  LayoutGrid,
  ArrowUpRight
} from 'lucide-react'

const services = [
  {
    id: 1,
    icon: House,
    title: 'Residential Design',
    description:
      'Beautiful and comfortable living spaces designed around your lifestyle.'
  },
  {
    id: 2,
    icon: Building2,
    title: 'Commercial Design',
    description:
      'Modern and functional workspaces that inspire creativity and productivity.'
  },
  {
    id: 3,
    icon: Lightbulb,
    title: 'Lighting Design',
    description:
      'Perfect lighting solutions to create the right atmosphere in every space.'
  },
  {
    id: 4,
    icon: LayoutGrid,
    title: 'Space Planning',
    description:
      'Smart layouts that maximize space, comfort and functionality.'
  }
]

function Services() {
  return (
    <section
      id="services"
      className="bg-[#F5F3EF] px-5 py-20 sm:px-8 md:px-12 lg:px-20"
    >

      {/* Section Heading */}
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col gap-4 md:flex-row
        md:items-end md:justify-between">

          <div>
            <p className="mb-3 text-sm uppercase tracking-[3px]
            text-[#B69B78]">
              What We Do
            </p>

            <h2 className="text-4xl leading-tight text-[#252525]
            sm:text-5xl lg:text-6xl">

              Our Design <span className="font-serif italic">
                Services.
              </span>

            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-600">
            We create beautiful, functional and timeless spaces
            that reflect your personality and lifestyle.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2
        lg:grid-cols-4">

          {services.map((service) => {

            const Icon = service.icon

            return (
              <div
                key={service.id}
                className="group rounded-2xl border border-[#E2DED6]
                bg-[#EAE7E0] p-7 transition duration-300
                hover:-translate-y-2 hover:bg-[#24231F]
                hover:text-white"
              >

                {/* Icon */}
                <div className="mb-8 flex h-12 w-12 items-center
                justify-center rounded-full bg-white text-[#B69B78]">
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-semibold
                text-[#252525] transition group-hover:text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mb-8 text-sm leading-7 text-gray-600
                transition group-hover:text-white/70">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="flex justify-end">
                  <ArrowUpRight
                    size={22}
                    className="text-[#B69B78] transition
                    group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Services