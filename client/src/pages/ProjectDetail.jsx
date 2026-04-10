import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Building, Activity, Calendar } from 'lucide-react';
import { projectService } from '../api';
import Loader from '../components/ui/Loader';
import Badge from '../components/ui/Badge';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data } = await projectService.getById(id);
        setProject(data);
      } catch (err) {
        console.error('Error fetching project:', err);
        setError('Project Details could not be loaded.');
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) return <div className="h-screen flex"><Loader fullScreen={false}/></div>;
  if (error || !project) return (
    <div className="container-custom section-padding text-center">
      <h2 className="text-2xl font-bold text-red-600 mb-4">{error || "Project Not Found"}</h2>
      <Link to="/projects" className="text-altiora-cobalt hover:underline">Return to Projects</Link>
    </div>
  );

  const getImageUrl = (url) => {
     if(!url) return null;
     if(url.startsWith('http')) return url;
     return `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${url}`;
  };

  const mainImage = project.images && project.images.length > 0 
    ? getImageUrl(project.images[0])
    : "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200";

  return (
    <div className="w-full bg-gray-50 pb-20">
      {/* Hero Image */}
      <div className="h-[40vh] md:h-[60vh] w-full relative">
        <img 
          src={mainImage} 
          alt={project.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-altiora-dark/90 to-transparent"></div>
        <div className="absolute bottom-0 w-full p-8 text-white">
          <div className="container-custom">
            <Link to="/projects" className="inline-flex items-center text-gray-300 hover:text-white mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
            </Link>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <Badge variant="primary">{project.sector}</Badge>
              <Badge variant={project.status === 'Completed' ? 'success' : 'warning'}>{project.status}</Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{project.name}</h1>
          </div>
        </div>
      </div>

      <div className="container-custom -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-altiora-dark mb-4">Project Overview</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
                {project.description}
              </p>
            </div>

            {/* Gallery (if multiple images exist) */}
            {project.images && project.images.length > 1 && (
               <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                  <h2 className="text-2xl font-bold text-altiora-dark mb-4">Gallery</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {project.images.slice(1).map((img, idx) => (
                      <img 
                        key={idx} 
                        src={getImageUrl(img)} 
                        alt={`Gallery ${idx+1} for ${project.name}`} 
                        className="w-full h-48 object-cover rounded-lg border shadow-sm"
                      />
                    ))}
                  </div>
               </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-altiora-dark border-b pb-4 mb-4">At a Glance</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <Building className="w-5 h-5 text-altiora-gold mt-1 mr-3 shrink-0" />
                  <div>
                    <span className="block text-sm text-gray-500 font-semibold">Client</span>
                    <span className="text-gray-800">{project.client}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-altiora-gold mt-1 mr-3 shrink-0" />
                  <div>
                    <span className="block text-sm text-gray-500 font-semibold">Location</span>
                    <span className="text-gray-800">{project.location}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Activity className="w-5 h-5 text-altiora-gold mt-1 mr-3 shrink-0" />
                  <div>
                    <span className="block text-sm text-gray-500 font-semibold">Sector</span>
                    <span className="text-gray-800">{project.sector}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Calendar className="w-5 h-5 text-altiora-gold mt-1 mr-3 shrink-0" />
                  <div>
                    <span className="block text-sm text-gray-500 font-semibold">Listed On</span>
                    <span className="text-gray-800">{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-altiora-cobalt p-6 rounded-xl shadow-sm text-white text-center">
                <h3 className="text-xl font-bold leading-tight mb-2">Need a similar engineering project executed?</h3>
                <p className="text-blue-100 text-sm mb-4">Contact our team to discuss project scopes and robust solutions.</p>
                <Link to="/contact" className="block w-full bg-white text-altiora-cobalt font-bold px-4 py-2 rounded-lg hover:bg-gray-100 transition shadow">
                    Get in Touch
                </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
