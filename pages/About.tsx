import React from 'react';
import { Award, Book, Briefcase, Calendar, CheckCircle } from 'lucide-react';
import { PERSONAL_DETAILS, SKILLS, TIMELINE } from '../constants';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">About Me</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Engineer. Educator. Problem Solver.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Bio & Info */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Biography */}
            <section>
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 flex items-center">
                <span className="bg-primary-100 p-2 rounded-lg mr-3">
                  <CheckCircle className="h-6 w-6 text-primary-600" />
                </span>
                Professional Biography
              </h2>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p className="mb-4">
                  I am {PERSONAL_DETAILS.name}, a dedicated Civil Engineer who graduated from <strong>Tribhuvan University, Thapathali Campus</strong> in 2025. My academic journey has been marked by a consistent pursuit of excellence, achieving First Division in my Bachelor's degree and strong performances throughout my schooling.
                </p>
                <p className="mb-4">
                  Currently, I serve as a <strong>Technical Faculty Teacher</strong> at Janata Madhyamik Vidhyalaya in Kawasoti. In this role, I have the privilege of mentoring Civil Engineering Diploma students, managing practical laboratories, and guiding young minds through the intricacies of engineering principles. This dual role of engineer and educator keeps me grounded in fundamentals while pushing me to stay updated with modern practices.
                </p>
                <p>
                  I am passionate about structural design, project management, and surveying. I bring an energetic, teamwork-oriented approach to every project. Whether it's conducting a Detailed Project Report (DPR) for municipal infrastructure or planning a curriculum, I crave learning and efficiency.
                </p>
              </div>
            </section>

            {/* Timeline */}
            <section>
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-8 flex items-center">
                <span className="bg-primary-100 p-2 rounded-lg mr-3">
                  <Calendar className="h-6 w-6 text-primary-600" />
                </span>
                Education & Experience
              </h2>
              <div className="relative border-l-2 border-slate-200 ml-4 space-y-8 pb-4">
                {TIMELINE.map((item, index) => (
                  <div key={item.id} className="relative pl-8">
                    {/* Dot */}
                    <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white ${item.type === 'work' ? 'bg-primary-600' : 'bg-slate-400'}`}></div>
                    
                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h3 className="text-lg font-bold text-slate-900">{item.role}</h3>
                        <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-slate-700 font-medium mb-2">{item.organization}</p>
                      <p className="text-slate-500 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Skills & Details */}
          <div className="space-y-12">
            
            {/* Skills Matrix */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-heading font-bold text-slate-900 mb-6 flex items-center">
                <Award className="h-5 w-5 text-primary-600 mr-2" />
                Technical Proficiency
              </h2>
              <div className="space-y-6">
                {SKILLS.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                      <span className="text-sm font-medium text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5">
                      <div 
                        className="bg-primary-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Personal Details</h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex justify-between">
                    <span>Date of Birth:</span>
                    <span className="font-medium text-slate-900">{PERSONAL_DETAILS.dob}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Degree:</span>
                    <span className="font-medium text-slate-900">BE Civil Engineering</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium text-slate-900">{PERSONAL_DETAILS.location}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Email:</span>
                    <span className="font-medium text-slate-900 text-right w-1/2 break-words">{PERSONAL_DETAILS.email}</span>
                  </li>
                </ul>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default About;