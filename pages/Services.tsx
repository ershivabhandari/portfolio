import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';
import { Service } from '../types';

// Helper to render icon dynamically
const IconRenderer = ({ iconName, className }: { iconName: string, className?: string }) => {
  const Icon = (LucideIcons as any)[iconName];
  return Icon ? <Icon className={className} /> : <LucideIcons.Circle className={className} />;
};

const Services: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-primary-900 text-white py-20 relative overflow-hidden">
         {/* Decorative circle */}
         <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-800 rounded-full opacity-50 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Services</h1>
          <p className="text-xl text-primary-100 max-w-2xl leading-relaxed">
            Comprehensive civil engineering and educational services tailored to modern infrastructure needs and academic excellence.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                 <IconRenderer iconName={service.iconName} className="h-8 w-8 text-primary-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-24">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-heading font-bold text-slate-900">How I Work</h2>
                <div className="h-1 w-16 bg-primary-600 mx-auto mt-4"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { title: 'Consultation', desc: 'Understanding client requirements and site constraints.' },
                    { title: 'Planning', desc: 'Feasibility studies and initial design concepts.' },
                    { title: 'Execution', desc: 'Detailed design, drafting, or project supervision.' },
                    { title: 'Delivery', desc: 'Final reporting and quality assurance.' }
                ].map((step, idx) => (
                    <div key={idx} className="relative text-center">
                        <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 z-10 relative">
                            {idx + 1}
                        </div>
                        {idx !== 3 && (
                            <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-slate-200 -z-0"></div>
                        )}
                        <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                        <p className="text-sm text-slate-600">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Services;