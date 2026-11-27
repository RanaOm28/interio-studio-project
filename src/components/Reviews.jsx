import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Homeowner',
    image: '/images/customer-1.jpg',
    rating: 5,
    review:
      'Interio completely transformed our home. The design, attention to detail, and overall experience were amazing. Every corner looks beautiful!'
  },
  {
    id: 2,
    name: 'Harshal Badgujar',
    role: 'Business Owner',
    image: '/images/customer-2.png',
    rating: 4,
    review:
      'I loved how the team understood my requirements. They created a modern and comfortable space that perfectly matches my personality.'
  },
  {
    id: 3,
    name: 'Rana Om',
    role: 'Apartment Owner',
    image: '/images/customer-3.png',
    rating: 5,
    review:
      'Excellent service and beautiful execution. The team was professional, creative, and supportive throughout the entire project.'
  },
  {
    id: 4,
    name: 'Aarti Patel',
    role: 'Homeowner',
    image: '/images/customer-4.jpg',
    rating: 5,
    review:
      'From planning to completion, everything was handled perfectly. Our living room now feels elegant, warm, and welcoming.'
  },
  {
    id: 5,
    name: 'Parth Maheshwari',
    role: 'Homeowner',
    image: '/images/customer-5.png',
    rating: 4,
    review:
      'From planning to completion, everything was handled perfectly. Our living room now feels elegant, warm, and welcoming.'
  },
  {
    id: 6,
    name: 'Manthan Prajapati',
    role: 'Homeowner',
    image: '/images/customer-5.jpg',
    rating: 5,
    review:
      'From planning to completion, everything was handled perfectly. Our living room now feels elegant, warm, and welcoming.'
  }
]

function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Show 3 reviews at a time
  const visibleReviews = Array.from(
    { length: 3 },
    (_, index) => reviews[(currentIndex + index) % reviews.length]
  )

  // Next button
  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  // Previous button
  const prevReview = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + reviews.length) % reviews.length
    )
  }

  return (
    <section
      id="reviews"
      className="w-full bg-[#F5F3EF] px-5 py-20 sm:px-8 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-xs uppercase tracking-[3px] text-[#B69B78]">
              Client Testimonials
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#252525] sm:text-5xl lg:text-6xl">
              What our clients
              <span className="italic text-[#B69B78]"> say.</span>
            </h2>

            <p className="mt-5 max-w-[500px] text-sm leading-7 text-[#77736D] sm:text-base">
              Real experiences, beautiful transformations, and
              happy clients. Discover what people say about working
              with our interior design studio.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            <button
              onClick={prevReview}
              aria-label="Previous reviews"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B69B78] text-[#252525] transition hover:bg-[#B69B78] hover:text-white"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={nextReview}
              aria-label="Next reviews"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#24231F] text-white transition hover:bg-[#B69B78]"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {visibleReviews.map((item) => (
            <div
              key={item.id}
              className="flex min-h-[340px] flex-col justify-between bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-9"
            >
              <div>
                {/* Quote Icon */}
                <div className="mb-6 flex items-center justify-between">
                  <Quote
                    size={34}
                    className="text-[#B69B78]"
                  />

                  {/* Star Rating */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={17}
                        className={
                          index < item.rating
                            ? 'fill-[#B69B78] text-[#B69B78]'
                            : 'text-[#D8D5CF]'
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Review Description */}
                <p className="text-sm leading-8 text-[#66635E]">
                  "{item.review}"
                </p>
              </div>

              {/* Customer Details */}
              <div className="mt-8 flex items-center gap-4 border-t border-[#EAE7E1] pt-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-medium text-[#252525]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#8A867F]">
                    {item.role}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Slide Indicator */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {reviews.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show reviews starting from ${item.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? 'w-8 bg-[#B69B78]'
                  : 'w-2 bg-[#D5D0C7]'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Reviews