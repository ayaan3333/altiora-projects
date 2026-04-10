import React, { useState, useEffect } from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';
import Loader from '../components/ui/Loader';
import { projectService } from '../api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await projectService.getAll();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const sectors = ['All', ...new Set(projects.map(p => p.sector))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.sector === filter);

  return (
    <div className="w-full">
      <section className="bg-altiora-dark py-20 text-center text-white border-b-4 border-altiora-gold">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Showcasing our precision engineering and operational expertise across sectors.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50 min-h-[60vh]">
        <div className="container-custom">
          
          {loading ? (
            <Loader />
          ) : (
            <>
              {projects.length > 0 ? (
                <>
                  <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {sectors.map(sector => (
                      <button
                        key={sector}
                        onClick={() => setFilter(sector)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter === sector 
                            ? 'bg-altiora-cobalt text-white shadow-md' 
                            : 'bg-white text-gray-600 hover:bg-altiora-light border border-gray-200'
                        }`}
                      >
                        {sector}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map(project => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                  
                  {filteredProjects.length === 0 && (
                     <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                       No projects found in this sector.
                     </div>
                  )}
                </>
              ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Portfolio Updating</h3>
                  <p className="text-gray-500">We are currently curating our latest engineering projects.</p>
                </div>
              )}
            </>
          )}

        </div>
      </section>
    </div>
  );
};

export default Projects;
