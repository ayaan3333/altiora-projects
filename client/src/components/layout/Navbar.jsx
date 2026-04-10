import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home',       path: '/' },
    { name: 'About Us',   path: '/about' },
    { name: 'Services',   path: '/services' },
    { name: 'Projects',   path: '/projects' },
    { name: 'Contact',    path: '/contact' },
  ];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-md border-b border-gray-100 py-0'
          : 'bg-transparent py-0'
      }`}>
        <div className="container-custom">
          <div className="flex justify-between h-16 md:h-[72px] items-center">

            {/* Logo + Name */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img
                src="/logo.jpg"
                alt="ALTIORA PROJECTS LLP"
                className={`w-auto transition-all duration-300 ${scrolled ? 'h-10' : 'h-12 md:h-14'}`}
              />
              <div className="flex flex-col">
                <span className={`font-extrabold leading-tight transition-all duration-300 ${
                  scrolled ? 'text-sm md:text-base text-altiora-navy' : 'text-sm md:text-base text-altiora-navy'
                }`}>
                  ALTIORA PROJECTS
                </span>
                <span className={`font-semibold tracking-widest uppercase transition-all duration-300 ${
                  scrolled ? 'text-[9px] text-altiora-gray' : 'text-[9px] text-altiora-cobalt'
                }`}>
                  LLP
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-sm font-semibold transition-all duration-200 relative py-2 whitespace-nowrap ${
                      isActive
                        ? 'text-altiora-cobalt'
                        : scrolled
                          ? 'text-altiora-navy hover:text-altiora-cobalt'
                          : 'text-altiora-navy hover:text-altiora-cobalt'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-altiora-gold rounded-full" />
                    )}
                  </Link>
                );
              })}

              <Link
                to="/contact"
                className="ml-2 px-5 py-2.5 bg-altiora-cobalt text-white rounded-xl text-sm font-semibold hover:bg-altiora-gold hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile: phone + hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href="tel:+91XXXXXXXXXX"
                className="touch-target w-10 h-10 rounded-full bg-altiora-cobalt/10 text-altiora-cobalt flex items-center justify-center"
                aria-label="Call us"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="touch-target w-10 h-10 rounded-xl bg-altiora-cobalt/10 text-altiora-navy flex items-center justify-center hover:bg-altiora-cobalt hover:text-white transition-all duration-200"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-altiora-navy/60 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* Drawer */}
        <div className={`absolute top-0 right-0 h-full w-4/5 max-w-xs bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-altiora-navy to-altiora-dark">
            <div className="flex items-center gap-2">
              <img src="/logo.jpg" alt="ALTIORA" className="h-9 w-auto" />
              <span className="text-white font-bold text-sm">ALTIORA PROJECTS</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-altiora-cobalt/10 text-altiora-cobalt border-l-4 border-altiora-gold'
                      : 'text-altiora-navy hover:bg-gray-50 hover:text-altiora-cobalt'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

          </nav>

          {/* CTA at bottom */}
          <div className="px-4 pb-8 pt-4 border-t border-gray-100">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3.5 bg-altiora-cobalt text-white rounded-2xl font-bold text-sm hover:bg-altiora-gold transition-all duration-300 shadow-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+91XXXXXXXXXX"
              className="mt-3 flex items-center justify-center gap-2 py-3 text-altiora-cobalt text-sm font-medium border border-altiora-cobalt/20 rounded-2xl hover:bg-altiora-cobalt/5 transition-all"
            >
              <Phone className="w-4 h-4" />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
