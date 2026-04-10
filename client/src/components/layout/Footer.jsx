import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home',             path: '/' },
    { name: 'About Us',         path: '/about' },
    { name: 'Our Services',     path: '/services' },
    { name: 'Projects',         path: '/projects' },
    { name: 'Contact Us',       path: '/contact' },
  ];

  const services = [
    'Infrastructure Development',
    'Engineering & Construction',
    'Architecture & Planning',
    'MEP Works',
    'Smart Infrastructure',
    'Manpower Supply',
  ];

  return (
    <footer className="bg-altiora-navy border-t-2 border-altiora-cobalt/30 pt-14 md:pt-20 pb-6 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-altiora-cobalt/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-altiora-gold/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="container-custom relative z-10">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 pb-12 border-b border-white/5">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.jpg" alt="ALTIORA PROJECTS LLP" className="h-14 w-auto opacity-90" />
              <div>
                <p className="text-white font-bold text-sm tracking-wide uppercase leading-tight">ALTIORA PROJECTS</p>
                <p className="text-altiora-cobalt text-[10px] font-semibold tracking-widest uppercase">LLP</p>
              </div>
            </Link>
            <p className="text-sm text-blue-100/55 font-light leading-relaxed">
              Delivering premium construction and infrastructure EPC solutions built to last. Engineering the future together.
            </p>
            <p className="text-xs text-blue-100/30 font-medium">LLPIN: ACV-9892</p>

            {/* Social icons */}
            <div className="flex gap-3 pt-1">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-altiora-gold hover:bg-altiora-gold hover:text-altiora-navy transition-all duration-300 hover:-translate-y-0.5">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="inline-flex items-center gap-1.5 text-sm text-blue-100/55 hover:text-altiora-gold transition-all duration-200 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">Our Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="inline-flex items-center gap-1.5 text-sm text-blue-100/55 hover:text-altiora-gold transition-all duration-200 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">Contact</h3>
            <div className="space-y-4">
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="flex items-start gap-3 text-sm text-blue-100/55 hover:text-altiora-gold transition-colors group">
                <MapPin className="w-4 h-4 text-altiora-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">250 KVA Bus Stand, Nagam,<br />Chadoora, Budgam, J&K - 191113</span>
              </a>
              <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-3 text-sm text-blue-100/55 hover:text-altiora-gold transition-colors">
                <Phone className="w-4 h-4 text-altiora-gold shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </a>
              <a href="mailto:altioraprojectsllp@gmail.com" className="flex items-center gap-3 text-sm text-blue-100/55 hover:text-altiora-gold transition-colors">
                <Mail className="w-4 h-4 text-altiora-gold shrink-0" />
                <span className="break-all">altioraprojectsllp@gmail.com</span>
              </a>
            </div>

            {/* CTA */}
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-altiora-cobalt text-white rounded-xl text-sm font-semibold hover:bg-altiora-gold hover:text-altiora-navy transition-all duration-300 shadow-md">
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/25 font-light">
          <p>&copy; {new Date().getFullYear()} ALTIORA PROJECTS LLP. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-altiora-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-altiora-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
