import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import { Target, Eye, HeartHandshake, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-altiora-navy to-altiora-dark py-20 md:py-28 text-center text-white">
        <div className="container-custom">
          <h1 className="section-title text-white mb-4">About ALTIORA PROJECTS</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Pioneering modern infrastructure, built on a foundation of trust and technical excellence.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader title="Our Story" align="left" />
              <div className="text-gray-600 space-y-4 text-lg">
                <p>
                  Incorporated on <strong className="text-altiora-dark">5 March 2026</strong>, ALTIORA PROJECTS LLP (LLPIN: ACV-9892) was founded with a singular vision: to deliver world-class construction and engineering solutions in Jammu & Kashmir and beyond.
                </p>
                <p>
                  Operating out of our registered office in Nagam, Chadoora, Budgam, we bring together decades of combined expertise in architecture, urban planning, MEP works, and manpower supply.
                </p>
                <p>
                  Our commitment transcends mere construction; we focus on building resilient spaces, smart infrastructure, and operational longevity that empowers communities and businesses.
                </p>
              </div>
            </div>
            <div className="relative h-64 sm:h-80 md:h-[420px] overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800" 
                alt="Construction Team Meeting" 
                className="w-full h-full object-cover rounded-xl shadow-lg border-4 border-white"
              />
              <div className="absolute bottom-4 left-4 bg-altiora-navy/90 backdrop-blur-sm p-5 rounded-xl shadow-xl border border-white/10 max-w-[260px]">
                <p className="text-white text-lg font-bold border-l-4 border-altiora-gold pl-4">
                  "Excellence in Engineering, Integrity in Execution."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 text-altiora-cobalt rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the undisputed leader in sustainable infrastructure development, transforming landscapes with state-of-the-art engineering while setting the industry benchmark for quality and safety.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 text-altiora-gold rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To execute complex projects meticulously within stipulated timelines and budgets, integrating smart technologies and maintaining an unwavering commitment to operational excellence.
              </p>
            </div>

            {/* Core Values */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 text-green-600 rounded-full flex items-center justify-center mb-6">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Core Values</h3>
              <ul className="text-gray-600 text-left space-y-2 w-full ml-4">
                {['Integrity & Transparency', 'Innovation & Adaptability', 'Uncompromising Quality', 'Safety First Approach'].map((v, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-altiora-gold shrink-0" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
