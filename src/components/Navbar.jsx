import React, { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { Link } from 'react-scroll'

const Navbar = () => {
  //scrolling state
  const [isScrolled, setIsScrolled] = useState(false)
  //menu state open or close
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  //initially the menu is closed 
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-300 ${
        isScrolled ? 'bg-blue-900 text-white shadow-md' : 'bg-transparent text-white'
      }`}
    >
      {/* Logo */}
      <img src={logo} alt="logo" className="h-8 w-auto" />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 text-white">
        <li className="cursor-pointer">
          <Link to="hero" smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>

        <li className="cursor-pointer">
          <Link to="program" smooth={true} offset={-80} duration={500}>
            Program
          </Link>
        </li>

        <li className="cursor-pointer">
          <Link to="about" smooth={true} offset={-80} duration={500}>
            About us
          </Link>
        </li>

        <li className="cursor-pointer">
          <Link to="campus" smooth={true} offset={-80} duration={500}>
            Campus
          </Link>
        </li>

        <li className="cursor-pointer">
          <Link to="testimonials" smooth={true} offset={-80} duration={500}>
            Testimonials
          </Link>
        </li>

        <li
          className={`bg-white text-gray-800 px-5 py-2 rounded-full cursor-pointer ${
            isScrolled ? 'hover:bg-green-400 transition' : 'hover:bg-blue-800 hover:text-white transition'
          }`}
        >
          <Link to="contact" smooth={true} offset={-80} duration={800}>
            Contact us
          </Link>
        </li>
      </ul>

      {/* Mobile Hamburger Button */}
      {/* 3 hamburger lines  */}
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
      </button>

      {/* Mobile Menu */}
      <div
        className={`absolute top-full left-0 w-full md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } ${isScrolled ? 'bg-blue-900' : 'bg-blue-950/95'}`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 text-white">
          <li className="cursor-pointer">
            <Link to="hero" smooth={true} offset={0} duration={500} onClick={closeMenu}>
              Home
            </Link>
          </li>

          <li className="cursor-pointer">
            <Link to="program" smooth={true} offset={-80} duration={500} onClick={closeMenu}>
              Program
            </Link>
          </li>

          <li className="cursor-pointer">
            <Link to="about" smooth={true} offset={-80} duration={500} onClick={closeMenu}>
              About us
            </Link>
          </li>

          <li className="cursor-pointer">
            <Link to="campus" smooth={true} offset={-80} duration={500} onClick={closeMenu}>
              Campus
            </Link>
          </li>

          <li className="cursor-pointer">
            <Link to="testimonials" smooth={true} offset={-80} duration={500} onClick={closeMenu}>
              Testimonials
            </Link>
          </li>

          <li className="bg-white text-gray-800 px-5 py-2 rounded-full cursor-pointer hover:bg-blue-200 transition">
            <Link to="contact" smooth={true} offset={-80} duration={800} onClick={closeMenu}>
              Contact us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
