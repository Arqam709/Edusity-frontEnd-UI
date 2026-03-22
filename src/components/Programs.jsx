import React from 'react'
import program1 from '../assets/program-1.png'
import program2 from '../assets/program-2.png'
import program3 from '../assets/program-3.png'
import programicon1 from '../assets/program-icon-1.png'
import programicon2 from '../assets/program-icon-2.png'
import programicon3 from '../assets/program-icon-3.png'
import whiteIcon from '../assets/white-arrow.png' // or any icon you want

const images = [
  {
    id: 1,
    image: program1,
    imge : programicon1,
    title : "bachelors"
  },
  {
    id: 2,
    image: program2,
    imge : programicon2,
    title : "Masters"
  },
  {
    id: 3,
    image: program3,
     imge : programicon3,
     title : "Phds"
  },
]

const Programs = () => {
  return (
    <div className="w-full px-6 md:px-16 py-16 bg-white" id='program'>
      <div className="text-center">
        <p className="text-sm font-semibold uppercase text-indigo-700">
          Our Program
        </p>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
          What We Offer
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {images.map((program) => (
          <div
            key={program.id} //react need this to see each card uniquely
            className="group relative overflow-hidden rounded-xl cursor-pointer"
          >
            <img
              src={program.image}
              alt={program.title}             // object-cover :fill the image box without streaching//
              className="w-full h-\[320px\] object-cover rounded-xl"
            />
            
            <div className="absolute inset-0 bg-indigo-900/55 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center text-white rounded-xl">
              <img src={program.imge} alt="" className="w-12 h-12 mb-4" />
              <p className="text-lg font-medium">{program.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Programs
