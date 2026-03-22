import React from 'react'
import gallery_1 from '../assets/gallery-1.png'
import gallery_2 from '../assets/gallery-2.png'
import gallery_3 from '../assets/gallery-3.png'
import gallery_4 from '../assets/gallery-4.png'
import white_arrow from '../assets/white-arrow.png'

const Campus = () => {
  const images = [
    gallery_1,
    gallery_2,
    gallery_3,
    gallery_4,
  ]

  return (
    <div className="w-full px-6 md:px-16 py-16 bg-white" id='campus'>
      <div className="text-center">
        <p className="text-sm font-semibold uppercase text-indigo-700">
          Gallery
        </p>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
          Campus Photos
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {images.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-xl">
            <img
              src={image}
              alt={`Campus ${index + 1}`}
              className="w-full h-\[300px\] object-cover rounded-xl hover:scale-105 transition duration-300 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button className="flex items-center gap-2 rounded-full bg-indigo-700 px-6 py-3 text-white font-medium hover:bg-indigo-800 transition cursor-pointer">
          See more here
          <img src={white_arrow} alt="" className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default Campus
