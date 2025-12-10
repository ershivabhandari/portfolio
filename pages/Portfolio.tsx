import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Infrastructure', 'Structural', 'Management'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            A showcase of engineering solutions, from infrastructure development to structural analysis.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <div className="flex items-center text-slate-500 mr-2">
            <Filter className="h-5 w-5 mr-2" />
            <span className="font-medium">Filter by:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === cat
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col">
              
              {/* Image Area */}
              <div className="h-64 sm:h-80 overflow-hidden relative group">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-primary-900 text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">{project.title}</h3>
                    <p className="text-sm text-slate-500 flex items-center">{project.location}</p>
                  </div>
                  <span className="text-slate-400 font-mono text-sm">{project.year}</span>
                </div>
                
                <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Additional Details for Case Study Feel */}
                <div className="space-y-4 mb-6 bg-slate-50 p-4 rounded-lg">
                    {project.challenges && (
                         <div className="mb-2">
                            <span className="text-xs font-bold text-slate-400 uppercase">Challenge</span>
                            <p className="text-sm text-slate-700">{project.challenges}</p>
                         </div>
                    )}
                     <div>
                        <span className="text-xs font-bold text-slate-400 uppercase">Role</span>
                        <p className="text-sm text-slate-700 font-medium">{project.role}</p>
                     </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;