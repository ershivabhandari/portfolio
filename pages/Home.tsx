import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Ruler, Users, Download } from 'lucide-react';
import { PROJECTS } from '../constants';

const Home: React.FC = () => {
  const heroImage = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop";
  const profileImage = "https://i.postimg.cc/fTtmKM2Y/profile-pic-website-1.jpg";

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Modern Hero Section */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden py-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Civil Engineering Construction" 
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60"></div>
          {/* Abstract geometric shape */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-primary-600/5 transform skew-x-12 translate-x-1/4"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
            
             {/* Image Column - Moved to Left */}
            <div className="flex-1 order-1 md:order-1 flex justify-center md:justify-start relative">
                {/* Image Container */}
                <div className="relative group">
                    {/* Main Circular Image */}
                    <div className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full p-2 bg-white/5 backdrop-blur-md border border-white/20 shadow-[0_0_50px_rgba(37,99,235,0.3)]">
                         <img 
                            src={profileImage} 
                            alt="Er. Shiva Bhandari" 
                            className="w-full h-full rounded-full object-cover object-top border-4 border-slate-900/50 shadow-inner"
                        />
                    </div>

                    {/* Enhanced Water Reflection Effect */}
                    <div className="absolute -bottom-16 left-0 w-full h-full transform scale-y-[-0.8] scale-x-[1.1] opacity-60 pointer-events-none select-none filter blur-sm">
                         <div className="w-full h-full rounded-full overflow-hidden opacity-70">
                             <img 
                                src={profileImage} 
                                alt="" 
                                className="w-full h-full rounded-full object-cover object-top opacity-50 mix-blend-overlay"
                            />
                         </div>
                         {/* Water Ripple Overlay */}
                         <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-primary-900/40 to-slate-900 rounded-full"></div>
                         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400/10 via-transparent to-transparent animate-pulse"></div>
                    </div>
                </div>
            </div>

            {/* Text Column - Moved to Right */}
            <div className="flex-1 order-2 md:order-2 text-center md:text-left animate-fade-in-up">
               <div className="inline-flex items-center space-x-3 mb-6 justify-center md:justify-start">
                  <span className="w-12 h-[3px] bg-primary-500 rounded-full"></span>
                  <span className="text-primary-300 text-sm font-bold uppercase tracking-[0.2em] shadow-black drop-shadow-md">
                      Civil Engineer & Educator
                  </span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-black text-white leading-[1.1] mb-8 drop-shadow-2xl tracking-tight">
                Er. Shiva Bhandari <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-blue-200 to-white">
                  Bhandari
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-200 mb-10 leading-relaxed font-light max-w-2xl mx-auto md:mx-0 border-l-4 border-primary-500/50 pl-6">
                Transforming landscapes into legacies. I blend technical precision with visionary engineering to craft resilient infrastructure that stands the test of time and inspire the next generation of builders.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
                <Link 
                  to="/portfolio" 
                  className="group relative px-8 py-4 bg-white text-slate-900 font-bold text-lg rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300"
                >
                   <span className="relative z-10 flex items-center">
                    View Portfolio <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-primary-100 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 -z-0"></div>
                </Link>
                
                <Link 
                  to="/resume" 
                  className="px-8 py-4 bg-transparent border border-slate-500 text-slate-300 font-bold text-lg rounded-full hover:border-white hover:text-white hover:bg-white/5 transition-all flex items-center justify-center backdrop-blur-sm"
                >
                  <Download className="mr-2 h-5 w-5" /> Resume
                </Link>
              </div>
            </div>

          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block opacity-60">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
        </div>
      </section>

      {/* Expertise Summary */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-bold uppercase tracking-widest text-sm block mb-2">What I Do</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Core Expertise</h2>
            <div className="h-1.5 w-24 bg-primary-600 mx-auto rounded-full"></div>
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">
              Merging academic knowledge with practical field experience to deliver quality results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Feature 1 */}
            <div className="p-8 bg-white border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300 shadow-sm">
                <Ruler className="h-8 w-8 text-slate-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Structural Design</h3>
              <p className="text-slate-600 leading-relaxed">
                Analysis and design of resilient structures using modern software like SAP2000 and AutoCAD.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-white border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group rounded-xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300 shadow-sm">
                <Users className="h-8 w-8 text-slate-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Technical Education</h3>
              <p className="text-slate-600 leading-relaxed">
                Imparting knowledge to Diploma students, managing labs, and fostering a collaborative learning environment.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group rounded-xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300 shadow-sm">
                <Layers className="h-8 w-8 text-slate-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Surveying & Mapping</h3>
              <p className="text-slate-600 leading-relaxed">
                Precise land measurement and topographic mapping for infrastructure development projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
             {/* Grid pattern overlay */}
             <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-700 pb-8">
            <div>
              <span className="text-primary-400 font-bold uppercase tracking-widest text-sm mb-2 block">Portfolio</span>
              <h2 className="text-4xl font-heading font-bold text-white mb-2">Featured Projects</h2>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center text-white hover:text-primary-400 transition-colors font-bold text-lg group">
              View All Projects <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-xl bg-slate-800 shadow-2xl">
                <div className="aspect-w-16 aspect-h-10 h-72 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
                  
                  <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full">
                     <span className="text-xs font-bold text-white uppercase tracking-wider">{project.category}</span>
                  </div>
                </div>
                
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white mb-1 leading-tight">{project.title}</h3>
                  <p className="text-slate-300 text-sm mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">{project.description}</p>
                  
                  <Link to="/portfolio" className="inline-flex items-center text-primary-400 font-bold text-sm hover:text-white transition-colors">
                    View Case Study <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 md:hidden text-center">
            <Link to="/portfolio" className="inline-flex items-center text-primary-400 hover:text-white font-semibold">
              View All Projects <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;