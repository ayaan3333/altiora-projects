import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ServiceCard = ({ title, description, icon: Icon, delay = 0 }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="glass-panel p-8 group flex flex-col items-start h-full transition-shadow duration-300 hover:shadow-glass-hover cursor-pointer will-change-transform border-2 border-gray-200/60 border-b-4 border-b-altiora-gold hover:border-altiora-cobalt hover:border-b-altiora-gold"
    >
      <div className="w-16 h-16 bg-gradient-to-br from-altiora-light to-white/50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-altiora-cobalt transition-colors duration-500 shadow-sm">
        <Icon className="w-8 h-8 text-altiora-cobalt group-hover:text-altiora-gold transition-colors duration-500 drop-shadow-sm" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-altiora-navy mb-4 group-hover:text-altiora-cobalt transition-colors">{title}</h3>
      <p className="text-gray-600 font-medium leading-relaxed mb-6 flex-grow">{description}</p>
      
      <Link 
        to="/services" 
        className="mt-auto inline-flex items-center text-altiora-cobalt font-bold group-hover:text-altiora-gold transition-colors pt-2 border-t border-gray-200/50 w-full"
      >
        Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
      </Link>
    </motion.div>
  );
};

export default ServiceCard;
