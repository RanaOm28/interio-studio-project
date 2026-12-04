import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'

const faqs = [
  {
    question: 'How do I begin an interior design project with Interio?',
    answer:
      'Start with a consultation call or message. We discuss your space, requirements, timeline, preferred style, and budget before preparing the right design approach.'
  },
  {
    question: 'Do you handle complete interior execution?',
    answer:
      'Yes. We manage the complete process, including space planning, design concepts, materials, furniture, lighting, contractor coordination, and final installation.'
  },
  {
    question: 'Can you work with my existing furniture or finishes?',
    answer:
      'Absolutely. Where suitable, we can thoughtfully blend existing pieces with new furniture, finishes, and decor to create a cohesive and cost-conscious result.'
  },
  {
    question: 'How long does a residential project usually take?',
    answer:
      'The timeline depends on the scope and size of the project. After the initial consultation and site evaluation, we provide a clear schedule with each stage of the work.'
  },
  {
    question: 'Do you provide quotations before the work begins?',
    answer:
      'Yes. Once the scope, design direction, and selected materials are confirmed, we share a detailed quotation and transparent project plan for approval.'
  }
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  
  return (
    <section
      id="faq"
      className="w-full overflow-hidden bg-[#F5F3EF] px-5 py-20 sm:px-8 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        {/* Left Introduction */}
        <div className="lg:sticky lg:top-10">
          <p className="mb-5 text-xs uppercase tracking-[3px] text-[#B69B78]">
            Common Questions
          </p>

          <h2 className="font-serif text-4xl leading-[1.08] text-[#252525] sm:text-5xl lg:text-6xl">
            Everything you
            <span className="italic text-[#B69B78]"> need to know.</span>
          </h2>

          <p className="mt-6 max-w-[430px] text-sm leading-7 text-[#77736D] sm:text-base">
            A few answers to help you understand our process, services, and what to expect
            before your project begins.
          </p>

          <a
            href="mailto:hello@interio.com"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#B69B78] pb-2 text-sm font-medium text-[#252525] transition hover:gap-5"
          >
            Ask Another Question
            <ArrowUpRight size={18} />
          </a>

          <div className="mt-10 h-px w-full bg-[#DED9CF]" />

          <p className="mt-5 text-xs uppercase tracking-[2px] text-[#77736D]">
            Consultation · Planning · Execution · Handover
          </p>
        </div>

        {/* Accordion */}
        <div className="border-t border-[#DED9CF]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <article
                key={faq.question}
                className="border-b border-[#DED9CF]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left sm:py-8"
                >
                  <span className="flex items-start gap-4 sm:gap-6">
                    <span className="mt-1 font-serif text-sm italic text-[#B69B78]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-xl leading-snug text-[#252525] transition group-hover:text-[#A88D69] sm:text-2xl">
                      {faq.question}
                    </span>
                  </span>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D3CBBF] text-[#252525] transition group-hover:border-[#B69B78] group-hover:bg-[#B69B78] group-hover:text-white">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[680px] pb-8 pl-10 pr-14 text-sm leading-8 text-[#77736D] sm:pl-14 sm:text-base">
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

export default FAQ
