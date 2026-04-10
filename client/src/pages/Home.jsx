import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HardHat, Ruler, Building2, Lightbulb, Users, Truck, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import ServiceCard from '../components/ui/ServiceCard';
import ProjectCard from '../components/ui/ProjectCard';
import Loader from '../components/ui/Loader';
import BuildingSequence from '../components/ui/BuildingSequence';
import DesignerCard from '../components/ui/DesignerCard';
import ServiceSlider from '../components/ui/ServiceSlider';
import { projectService } from '../api';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await projectService.getAll();
        setFeaturedProjects(data.slice(0, 3)); 
      } catch (error) {
        console.error('Failed to load projects', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // GSAP Scroll Animations
  useGSAP(() => {
    const sections = gsap.utils.toArray('.gsap-section');
    sections.forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none reverse",
        }
      });
    });

    gsap.from('.hero-text-anim', {
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 1.5,
      ease: "power4.out",
      delay: 0.5
    });
  }, { scope: containerRef });

  const services = [
    { title: 'Infrastructure Development', description: 'Building critical infrastructure including roads, bridges, and transport networks with world-class quality.', icon: Truck },
    { title: 'Engineering & Construction', description: 'End-to-end civil structural planning, engineering, and robust execution for large-scale projects.', icon: HardHat },
    { title: 'Architecture & Planning', description: 'Innovative urban planning and aesthetic architectural designs tailored strictly to functional needs.', icon: Ruler },
    { title: 'MEP Works', description: 'Comprehensive mechanical, electrical, plumbing, and firefighting solutions for commercial spaces.', icon: Building2 },
    { title: 'Smart Infrastructure', description: 'Integrating IT networks and smart technologies to power futuristic real estate.', icon: Lightbulb },
    { title: 'Manpower Supply', description: 'Deploying highly skilled professionals and laborers to meet demanding project timelines.', icon: Users }
  ];

  const features = [
    { title: 'Quality Assurance', desc: 'We deliver projects meeting stringent global quality standards.', icon: ShieldCheck },
    { title: 'On-Time Delivery', desc: 'Committed to completing engineering projects strictly within accepted timelines.', icon: Clock },
    { title: 'Industry Experts', desc: 'Our team comprises seasoned engineers and execution specialists.', icon: Award },
  ];

  return (
    <div ref={containerRef} className="w-full bg-altiora-light">

      {/* ── Cinematic Building Hero ── */}
      <BuildingSequence />

      {/* ─── Services Slider ─────────────────────────────────────────────── */}
      <section className="gsap-section section-padding relative bg-altiora-navy overflow-hidden">
        {/* Glossy background glow blobs */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-altiora-cobalt/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-altiora-gold/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

        <div className="container-custom relative z-10">
          <SectionHeader
            title="Our Core Expertise"
            subtitle="Delivering excellence across multiple domains of infrastructure and construction management."
            light
          />
        </div>

        {/* Slider track — infinite duplicate trick */}
        <ServiceSlider services={services} />

        <div className="text-center mt-12 relative z-10">
          <Link to="/services">
            <Button variant="secondary" className="group rounded-full bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-altiora-gold hover:text-altiora-navy hover:border-altiora-gold shadow-xl hover:shadow-altiora-gold/30 transition-all duration-300 px-8">
              View All Services <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
          </Link>
        </div>
      </section>


      {/* Why Choose Us */}
      <section className="gsap-section section-padding relative bg-altiora-dark text-white overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-altiora-cobalt opacity-5 blur-[150px] rounded-full transform translate-x-1/3" />
        
        <div className="container-custom relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2 space-y-10">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Why Partner With <span className="text-altiora-gold">Altiora?</span></h2>
              <p className="text-blue-100 text-xl font-light leading-relaxed">
                We bring unparalleled engineering excellence mixed with robust project management. Our commitment is to transform blueprints into resilient physical structures efficiently.
              </p>
              
              <div className="space-y-8">
                {features.map((item, idx) => (
                  <div key={idx} className="flex gap-6 items-start group">
                    <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-altiora-gold group-hover:bg-altiora-gold group-hover:text-altiora-navy transition-all duration-500 shadow-xl">
                      <item.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-semibold mb-2 group-hover:text-altiora-gold transition-colors duration-300">{item.title}</h4>
                      <p className="text-blue-200/80 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Mobile: single full-width image | Desktop: two offset portrait cards */}
            <div className="w-full lg:w-1/2">
              {/* Mobile single image */}
              <div className="block lg:hidden rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=900"
                  alt="Construction site team"
                  className="w-full h-72 sm:h-96 object-cover"
                />
              </div>

              {/* Desktop two offset portrait cards */}
              <div className="hidden lg:block relative h-[600px]">
                <div className="absolute inset-0 grid grid-cols-2 gap-6">
                  <div className="h-[400px] mt-10 rounded-3xl overflow-hidden glass-panel p-2 transform hover:scale-105 transition-transform duration-500 z-10">
                    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800" alt="Construction detail" className="w-full h-full object-cover rounded-2xl" />
                  </div>
                  <div className="h-[450px] mt-24 rounded-3xl overflow-hidden glass-panel p-2 transform hover:scale-105 transition-transform duration-500">
                    <img src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800" alt="Blueprint planning" className="w-full h-full object-cover rounded-2xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="gsap-section section-padding bg-[#F4F7F9]">
        <div className="container-custom">
          <SectionHeader 
            title="Featured Projects" 
            subtitle="A cinematic glimpse into our recently delivered engineering milestones."
          />
          
          {loading ? (
            <div className="py-20 flex justify-center"><Loader /></div>
          ) : (
            <div className="mt-16">
              {featuredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {featuredProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} index={idx} />
                  ))}
                </div>
              ) : (
                <div className="glass-panel p-16 text-center text-gray-500 rounded-3xl border-dashed border-2 border-altiora-cobalt/30">
                  <p className="text-xl">Check back later for our showcased projects.</p>
                </div>
              )}
              
              <div className="text-center mt-20">
                <Link to="/projects">
                  <Button variant="outline" className="group rounded-full border-2 border-altiora-cobalt text-altiora-cobalt hover:bg-altiora-cobalt hover:text-white px-10 py-3 transition-all duration-300">
                    Explore Our Portfolio <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Designer Card — between projects & CTA ── */}
      <DesignerCard />

      {/* Premium CTA Section */}
      <section className="gsap-section relative py-24 text-center overflow-hidden bg-altiora-navy">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-altiora-cobalt rounded-full blur-[120px] opacity-20" />
        
        <div className="container-custom relative z-10 glass-dark p-16 rounded-[3rem] border border-white/10 max-w-4xl mx-auto shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to Build the Future?</h2>
          <p className="text-blue-200/80 mb-10 text-xl font-light">
            Get in touch with our experts to discuss your architectural requirements, scope, and engineering timelines.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-gradient-to-r from-altiora-gold to-yellow-500 text-altiora-navy hover:shadow-[0_0_30px_rgba(255,215,0,0.6)] hover:scale-105 font-bold px-12 py-4 rounded-2xl transition-all duration-300 border-0">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
