import React, { useState } from 'react'
import user1 from '../assets/user-1.png'
import user2 from '../assets/user-2.png'
import user3 from '../assets/user-3.png'
import user4 from '../assets/user-4.png'

const Testimonials = () => {
  const testimonialsData = [
    {
      id: 1,
      image: user1,
      name: 'Emily Williams',
      location: 'Edusity, USA',
      text: 'Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.',
    },
    {
      id: 2,
      image: user2,
      name: 'William Jackson',
      location: 'Edusity, USA',
      text: 'Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.',
    },
    {
      id: 3,
      image: user3,
      name: 'Sophia Brown',
      location: 'Edusity, USA',
      text: 'My experience at Edusity has been amazing. The faculty members are supportive, and the learning environment helped me grow both academically and personally.',
    },
    {
      id: 4,
      image: user4,
      name: 'James Anderson',
      location: 'Edusity, USA',
      text: 'Edusity gave me opportunities to learn, connect, and improve my future. I really enjoyed the campus life and the overall educational experience.',
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    if (currentIndex < testimonialsData.length - 2) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <div className="w-full px-6 md:px-16 py-16 bg-white" id='testimonials'>
      <div className="relative max-w-6xl mx-auto">
        
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center cursor-pointer rounded-full bg-indigo-700 text-white text-2xl shadow-md hover:bg-indigo-800 transition disabled:opacity-50"
        >
          ←
        </button>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={currentIndex === testimonialsData.length - 2}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer flex h-12 w-12 items-center justify-center rounded-full bg-indigo-700 text-white text-2xl shadow-md hover:bg-indigo-800 transition disabled:opacity-50"
        >
          →
        </button>

        {/* Viewport */}
        <div className="overflow-hidden mx-16">
          {/* Track */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 50}%)` }}
          >
            {testimonialsData.map((item) => (
              <div key={item.id} className="w-1/2 shrink-0 px-4">
                <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6 h-full">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      className="w-14 h-14 rounded-full border-4 border-indigo-500 object-cover"
                    />

                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500">{item.location}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-gray-600 leading-relaxed text-sm md:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Testimonials
