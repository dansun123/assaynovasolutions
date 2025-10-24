'use client'

import React from 'react'

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-biotech-blue">
              AssayNova Solutions
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-700 hover:text-biotech-blue transition-colors">
              Services
            </a>
            <a href="#about" className="text-gray-700 hover:text-biotech-blue transition-colors">
              About
            </a>
            <a href="#contact" className="bg-biotech-blue text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
