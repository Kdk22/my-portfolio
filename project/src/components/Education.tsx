import React from 'react';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

const Education: React.FC = () => {
  const education = [
    {
      degree: 'Bachelor of Computer Information System Management',
      institution: 'Pokhara University',
      location: 'Nepal',
      type: 'Bachelor\'s Degree'
    },
    {
      degree: 'Mobile Application Development Information Technology',
      institution: 'Cambrian College',
      location: 'Canada',
      type: 'Diploma'
    }
  ];

  const certifications = [
    {
      name: 'Microsoft Azure Administrator',
      code: 'AZ-104',
      issuer: 'Microsoft',
      icon: '🏆'
    },
    {
      name: 'Microsoft Azure Fundamentals',
      code: 'AZ-900',
      issuer: 'Microsoft',
      icon: '🏆'
    },
    {
      name: 'HashiCorp Cloud Engineer Certification - Terraform Associate',
      code: '003',
      issuer: 'HashiCorp',
      icon: '🏆'
    },
    {
      name: 'Microsoft Certified: DevOps Engineer Expert',
      code: 'AZ-400',
      issuer: 'Microsoft',
      icon: '🏆'
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-4">Education & Certifications</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Academic background and professional certifications that validate my expertise in cloud technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <div>
            <div className="flex items-center mb-8">
              <GraduationCap className="w-8 h-8 text-indigo-600 mr-3" />
              <h3 className="text-2xl font-bold text-zinc-800">Education</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-zinc-800 leading-tight">{edu.degree}</h4>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 ml-4 flex-shrink-0">
                      {edu.type}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-slate-600">
                      <GraduationCap className="w-4 h-4 mr-2" />
                      <span className="font-medium">{edu.institution}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <div className="flex items-center mb-8">
              <Award className="w-8 h-8 text-indigo-600 mr-3" />
              <h3 className="text-2xl font-bold text-zinc-800">Certifications</h3>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6 border border-indigo-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start">
                    <span className="text-2xl mr-4 flex-shrink-0">{cert.icon}</span>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-zinc-800 mb-2 leading-tight">{cert.name}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                        <span className="font-medium">{cert.issuer}</span>
                        <span className="px-2 py-1 bg-white rounded text-indigo-700 font-medium">
                          {cert.code}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Continuous Learning</h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              I'm committed to staying current with the latest cloud technologies and best practices. 
              Always exploring new certifications and learning opportunities to enhance my expertise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;