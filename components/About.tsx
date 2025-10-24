import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose AssayNova?
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              AssayNova Solutions is an innovative biotech LLC dedicated to advancing
              laboratory science through cutting-edge assay technologies and processes.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-biotech-green text-2xl mr-4">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Expert Team</h3>
                  <p className="text-gray-600">Experienced scientists and technicians with deep industry knowledge</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-biotech-green text-2xl mr-4">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Quality Assurance</h3>
                  <p className="text-gray-600">Rigorous standards and compliance with regulatory requirements</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-biotech-green text-2xl mr-4">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Innovation Focused</h3>
                  <p className="text-gray-600">Leveraging latest technologies to deliver superior solutions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-biotech-blue to-blue-900 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Our Commitment</h3>
            <p className="text-lg mb-6 text-blue-100">
              We are committed to delivering precision, reliability, and excellence
              in every project we undertake.
            </p>
            <p className="text-lg text-blue-100">
              Our mission is to empower laboratories with the tools and expertise
              they need to advance scientific discovery and improve patient outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
