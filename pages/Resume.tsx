import React from 'react';
import { Download, Mail, MapPin, Phone, Briefcase, GraduationCap, Award } from 'lucide-react';
import { PERSONAL_DETAILS, SKILLS, TIMELINE } from '../constants';

const Resume: React.FC = () => {
  return (
    <div className="bg-slate-100 py-12 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Actions */}
        <div className="flex justify-end mb-6">
          <button 
            onClick={() => window.print()} 
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-sm hover:bg-primary-700 transition-colors shadow-sm font-medium"
          >
            <Download className="h-4 w-4 mr-2" />
            Download / Print PDF
          </button>
        </div>

        {/* Resume Paper */}
        <div className="bg-white shadow-lg p-8 md:p-12 rounded-sm" id="printable-area">
          
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-8 mb-8">
            <h1 className="text-4xl font-heading font-bold text-slate-900 uppercase tracking-wide mb-2">
              {PERSONAL_DETAILS.name}
            </h1>
            <h2 className="text-xl text-primary-600 font-medium mb-6">
              {PERSONAL_DETAILS.title}
            </h2>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                {PERSONAL_DETAILS.email}
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                {PERSONAL_DETAILS.phone}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                {PERSONAL_DETAILS.location}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              
              {/* Profile */}
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center">
                  Profile
                </h3>
                <p className="text-slate-700 leading-relaxed text-justify">
                  {PERSONAL_DETAILS.about}
                </p>
              </section>

              {/* Experience */}
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
                   <Briefcase className="h-4 w-4 mr-2 text-primary-600" /> Professional Experience
                </h3>
                <div className="space-y-6">
                  {TIMELINE.filter(t => t.type === 'work').map((job) => (
                    <div key={job.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h4 className="text-lg font-bold text-slate-900">{job.role}</h4>
                        <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded">{job.period}</span>
                      </div>
                      <p className="text-primary-700 font-medium text-sm mb-2">{job.organization}</p>
                      <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
                        <li>{job.description}</li>
                        {/* Placeholder bullets for better resume look */}
                        {job.role.includes('Teacher') && <li>Developed curriculum and practical lab sessions.</li>}
                        {job.role.includes('Teacher') && <li>Mentored students in final year projects.</li>}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
                   <GraduationCap className="h-4 w-4 mr-2 text-primary-600" /> Education
                </h3>
                <div className="space-y-6">
                  {TIMELINE.filter(t => t.type === 'education').map((edu) => (
                    <div key={edu.id}>
                       <div className="flex justify-between items-baseline mb-1">
                        <h4 className="text-lg font-bold text-slate-900">{edu.organization}</h4>
                        <span className="text-sm text-slate-500">{edu.period}</span>
                      </div>
                      <p className="text-slate-700 font-medium">{edu.role}</p>
                      <p className="text-slate-500 text-sm mt-1">{edu.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              
              {/* Skills */}
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                  Skills
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 mb-2">Software</h4>
                    <div className="flex flex-wrap gap-2">
                      {SKILLS.filter(s => s.category === 'Software').map(s => (
                        <span key={s.name} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded border border-slate-200">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 mb-2">Technical</h4>
                    <div className="flex flex-wrap gap-2">
                       {SKILLS.filter(s => s.category === 'Technical').map(s => (
                        <span key={s.name} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded border border-slate-200">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
                  <Award className="h-4 w-4 mr-2" /> Certifications
                </h3>
                <ul className="space-y-4">
                   {TIMELINE.filter(t => t.type === 'certification').map((cert) => (
                     <li key={cert.id} className="text-sm">
                        <p className="font-bold text-slate-900">{cert.role}</p>
                        <p className="text-slate-500 text-xs">{cert.organization}, {cert.period}</p>
                     </li>
                   ))}
                </ul>
              </section>

              {/* Languages */}
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                  Languages
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex justify-between">
                    <span>English</span>
                    <span className="text-slate-400">Professional</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Nepali</span>
                    <span className="text-slate-400">Native</span>
                  </li>
                </ul>
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;