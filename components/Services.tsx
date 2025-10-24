import React from 'react'

const services = [
  {
    title: 'Assay Design',
    description: 'Custom-tailored assay design solutions that meet your specific research and diagnostic needs with precision and reliability.',
    icon: '🧬',
  },
  {
    title: 'Development',
    description: 'Comprehensive assay development services from concept to implementation, ensuring optimal performance and reproducibility.',
    icon: '🔬',
  },
  {
    title: 'Validation',
    description: 'Rigorous validation protocols that comply with industry standards and regulatory requirements for clinical and research applications.',
    icon: '✓',
  },
  {
    title: 'Manufacturing',
    description: 'State-of-the-art manufacturing processes ensuring consistency, scalability, and quality in every batch produced.',
    icon: '⚙️',
  },
  {
    title: 'Quality Control',
    description: 'Comprehensive QC processes with advanced testing methodologies to guarantee the highest standards of quality and safety.',
    icon: '📊',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for all your laboratory assay needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border-2 border-gray-100 hover:border-biotech-blue hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
