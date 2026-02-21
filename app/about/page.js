import React from 'react'
import Link from 'next/link'

const About = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">
            We’re building simple, fast, and reliable solutions to help creators
            and developers get paid effortlessly.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        
        {/* Text */}
        <div>
          <h2 className="text-3xl font-semibold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a small team focused on building user-friendly products with
            performance and scalability in mind. Our goal is to remove friction
            between creators and their supporters.
          </p>
          <p className="text-gray-600 leading-relaxed">
            From seamless payments to intuitive dashboards, everything we build
            is designed to feel fast, secure, and effortless.
          </p>
        </div>

        {/* Highlight Card */}
        <div className="bg-white rounded-2xl shadow-lg p-10 flex items-center justify-center">
          <div className="text-center">
            <h3 className="text-5xl font-bold text-indigo-600 mb-2">
              10K+
            </h3>
            <p className="text-gray-500">
              Creators Supported
            </p>
          </div>
        </div>

      </section>

      {/* CTA Section */}
      <section className="bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Want to work with us?
          </h2>
          <p className="text-gray-600 mb-6">
            Join thousands of creators already using our platform.
          </p>

          <Link href="/login">
          <button className="px-8 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition">
            Get Started
          </button>
          </Link>
        </div>
      </section>

    </main>
  )
}

export default About

export const metadata = {
  title: 'About - GetMeAChai',
  description: 'Learn more about our mission and values.',
}