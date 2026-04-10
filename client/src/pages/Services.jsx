import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import { Truck, HardHat, Ruler, Building2, Lightbulb, Users, BarChart3, Wrench, Boxes } from 'lucide-react';

const Services = () => {
  const serviceCategories = [
    {
      id: "infra",
      title: 'Infrastructure Development',
      icon: Truck,
      scope: 'Roads, Highways, Bridges, Tunnels, and Heavy Civil Concrete Structures.',
      benefits: 'Durability, adherence to regulatory standards, optimized logistics modeling.',
      useCases: 'Public sector transport networks, large-scale commercial estates.'
    },
    {
      id: "eng",
      title: 'Engineering & Construction',
      icon: HardHat,
      scope: 'Structural design, civil engineering execution, foundational safety modeling.',
      benefits: 'Budget accuracy, material optimization, extreme weather resilience.',
      useCases: 'High-rise residential/commercial towers, heavy industrial plants.'
    },
    {
      id: "arch",
      title: 'Architecture & Urban Planning',
      icon: Ruler,
      scope: 'Master planning, spatial utilization, aesthetic commercial layouts, zoning.',
      benefits: 'Modern aesthetically pleasing designs merged with highly functional workflows.',
      useCases: 'IT Parks, Modern Malls, Institutional Campuses.'
    },
    {
      id: "pmc",
      title: 'Project Management Consultancy',
      icon: BarChart3,
      scope: 'End-to-end oversight, budget tracking, contractor management, QA/QC audits.',
      benefits: 'Zero timeline overruns, risk mitigation, strict compliance.',
      useCases: 'Multi-phase institutional/government projects.'
    },
    {
      id: "mep",
      title: 'MEP Works',
      icon: Building2,
      scope: 'HVAC systems, industrial plumbing, electrical substations, firefighting grids.',
      benefits: 'Energy efficiency, superior safety standard compliance, automated control.',
      useCases: 'Hospitals, Datacenters, Large Corporate Offices.'
    },
    {
      id: "smart",
      title: 'IT & Smart Infrastructure',
      icon: Lightbulb,
      scope: 'IoT integrations, automated building management, robust network cabling.',
      benefits: 'Future-proofing, real-time energy monitoring, rapid connectivity.',
      useCases: 'Smart cities, modern corporate headquarters.'
    },
    {
      id: "manpower",
      title: 'Manpower Supply',
      icon: Users,
      scope: 'Skilled technicians, safety officers, heavy machinery operators, manual labor.',
      benefits: 'Scalable team sizing, fully vetted workforce, zero HR overhead.',
      useCases: 'Rapid-deployment scenarios, emergency construction needs.'
    },
    {
      id: "procurement",
      title: 'Procurement & Trading',
      icon: Boxes,
      scope: 'Bulk sourcing of TMT bars, cement, specialized machinery, raw aggregates.',
      benefits: 'Cost savings via direct manufacturer relationships, trusted material quality.',
      useCases: 'Turnkey projects requiring massive initial material stockpiles.'
    },
    {
      id: "oandm",
      title: 'Operations & Maintenance',
      icon: Wrench,
      scope: 'Predictive maintenance, facility upkeep, systems auditing, repair workflows.',
      benefits: 'Extended asset lifespan, minimal downtime for critical infrastructure.',
      useCases: 'Operating power substations, commercial building management.'
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-altiora-dark py-20 text-center text-white border-b-4 border-altiora-gold">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive, end-to-end engineering, procurement, and construction solutions.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader 
            title="What We Do" 
            subtitle="ALTIORA delivers a diverse portfolio of services tailored to meet stringent industry standards."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {serviceCategories.map((service) => (
              <div 
                key={service.id} 
                className="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200 border-b-4 border-b-altiora-gold hover:shadow-xl hover:border-altiora-cobalt hover:border-b-altiora-gold transition-all duration-300 flex flex-col"
              >
                <div className="bg-altiora-cobalt p-6 flex items-center gap-4 text-white">
                  <service.icon className="w-8 h-8 text-altiora-gold" />
                  <h3 className="text-xl font-bold leading-tight">{service.title}</h3>
                </div>
                
                <div className="p-6 flex flex-col flex-grow gap-4 text-gray-700">
                  <div>
                    <strong className="block text-altiora-dark mb-1">Scope of Work:</strong>
                    <p className="text-sm">{service.scope}</p>
                  </div>
                  <div>
                    <strong className="block text-altiora-dark mb-1">Key Benefits:</strong>
                    <p className="text-sm">{service.benefits}</p>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <strong className="block text-altiora-dark mb-1">Ideal Use Cases:</strong>
                    <p className="text-sm italic text-gray-500">{service.useCases}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      
      {/* Call to action */}
      <section className="bg-altiora-cobalt py-12 text-center text-white">
          <div className="container-custom">
              <h2 className="text-2xl font-bold mb-4">Require specialized services not listed here?</h2>
              <p className="mb-6 opacity-90">Our engineering team is equipped to handle custom infrastructural challenges.</p>
              <a href="/contact" className="inline-block bg-white text-altiora-cobalt font-semibold px-6 py-3 rounded hover:bg-gray-100 transition shadow">
                  Consult With Our Engineers
              </a>
          </div>
      </section>
    </div>
  );
};

export default Services;
