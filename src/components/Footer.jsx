import React from 'react'

const Footer = () => {
  return (
    <div className="w-full px-6 md:px-16 py-4 border-t flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-gray-600">
      
      {/* Left side */}
      <p>© 2026 Edusity. All rights reserved.</p>

      {/* Right side */}
      <div className="flex gap-6">
        <p className="cursor-pointer hover:text-blue-600 transition">
          Terms of Services
        </p>
        <p className="cursor-pointer hover:text-blue-600 transition">
          Privacy Policy
        </p>
      </div>

    </div>
  )
}

export default Footer
