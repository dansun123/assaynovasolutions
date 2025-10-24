import React from 'react'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Innovative Biotech
            <span className="block text-biotech-blue mt-2">Laboratory Solutions</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Serving laboratories with comprehensive assay design, development, validation,
            manufacturing, and quality control processes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-biotech-blue text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-800 transition-colors shadow-lg"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="bg-white text-biotech-blue border-2 border-biotech-blue px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
