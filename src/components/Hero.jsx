import React from 'react'
import Navbar from './Navbar'
import heroImg from '../assets/hero.png'

const Hero = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(8,0,58,0.5), rgba(8,0,58,0.5)), url(${heroImg})`,
      }}
      id='hero'
    >
      <Navbar />

      <div className="flex flex-col items-center justify-center text-center text-white px-4 min-h-screen pt-24">
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">
          We Ensure better education <br /> for a better world
        </h1>

        <p className="mt-4 text-sm md:text-lg max-w-2xl">
          Our cutting-edge curriculum is designed to empower students with the knowledge,
          skills, and experiences needed to excel in the dynamic field of education.
        </p>

        <button className="mt-6 bg-white text-gray-800 px-6 py-3 rounded-full font-medium hover:bg-blue-600 transition cursor-pointer">
          Explore more →
        </button>
      </div>
    </div>
  )
}

export default Hero
