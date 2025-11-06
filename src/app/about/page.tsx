"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-6">
            Your Safety, Our Technology
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto">
            At Vanora Robots, we specialize in creating innovative robotic solutions that prioritize safety and efficiency.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800/20 to-gray-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
                Our Founder's Vision
              </h2>
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  Born into a family of doctors spanning three generations, Mr Krishnan Nambiar developed a profound understanding of the importance of health & safety early in life. While choosing a different path from medicine, his commitment to protecting human life remained unwavering.
                </p>
                <p className="leading-relaxed">
                  His multidisciplinary expertise in Architecture, Robotics, and Communication, acquired from prestigious universities across continents, has been instrumental in realizing his vision. Today, he personally ensures that every team member shares this dedication to excellence and safety.
                </p>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10"></div>
              <Image
                src="/krishnan.png"
                alt="Founder Image"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Values Section */}
      <section className="relative py-16 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50 hover:border-red-500/50 transition-colors group">
              <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Quality Assurance</h3>
              <p className="text-gray-300">
                Every product undergoes stringent quality control measures before reaching our customers.
              </p>
            </div>

            <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50 hover:border-red-500/50 transition-colors group">
              <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Innovation</h3>
              <p className="text-gray-300">
                Our strong R&D background drives us to create robust and aesthetic robotic systems.
              </p>
            </div>

            <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50 hover:border-red-500/50 transition-colors group">
              <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Client Relationships</h3>
              <p className="text-gray-300">
                We believe in building lasting partnerships and continuously improving through customer feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-8">
            Our Mission
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            To revolutionize safety and efficiency through innovative robotic solutions, while maintaining the highest standards of quality and customer satisfaction. We're proud to serve some of the finest brands across the country, delivering exceptional equipment and expertise.
          </p>
        </div>
      </section>
    </div>
  );
}
