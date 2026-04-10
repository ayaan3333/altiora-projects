import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building, ArrowRight } from 'lucide-react';
import Badge from './Badge';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index = 0 }) => {
  const defaultImage = "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=800";
  const imageUrl = project.images && project.images.length > 0 
    ? (project.images[0].startsWith('http') ? project.images[0] : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${project.images[0]}`) 
    : defaultImage;

  const statusColor = {
    'Completed': 'success',
    'Ongoing': 'warning',
    'Planned': 'info'
  }[project.status] || 'default';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="glass-panel overflow-hidden group hover:shadow-glass-hover transition-all duration-500 border-2 border-gray-200/60 border-b-4 border-b-altiora-gold hover:border-altiora-cobalt hover:border-b-altiora-gold flex flex-col h-full"
    >
      <div className="relative h-60 overflow-hidden rounded-t-2xl">
        <motion.img 
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          src={imageUrl} 
          alt={project.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-altiora-navy/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
        <div className="absolute top-4 right-4">
           <Badge variant={statusColor}>{project.status}</Badge>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow bg-gradient-to-br from-white/60 to-white/40 backdrop-blur-md">
        <h3 className="text-2xl font-bold text-altiora-navy mb-3 group-hover:text-altiora-cobalt transition-colors duration-300 line-clamp-2">
          {project.name}
        </h3>
        <p className="text-gray-600 font-medium line-clamp-2 mb-6 flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-col gap-3 mb-8">
          <div className="flex items-center text-sm text-gray-800">
            <MapPin className="w-5 h-5 text-altiora-cobalt mr-3 shrink-0" />
            <span className="font-medium truncate">{project.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-800">
            <Building className="w-5 h-5 text-altiora-cobalt mr-3 shrink-0" />
            <span className="font-medium truncate">{project.client}</span>
          </div>
        </div>
        
        <div className="pt-5 border-t border-altiora-navy/10 mt-auto">
          <Link 
            to={`/projects/${project.id || project._id}`} 
            className="inline-flex items-center text-altiora-cobalt font-bold hover:text-altiora-gold transition-colors group/link"
          >
            View Details <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
