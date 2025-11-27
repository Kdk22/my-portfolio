import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Azure Cloud Engineer',
      company: 'EZ TEC INC',
      location: 'Canada',
      period: 'Jan 2021 - Present',
      type: 'Full-time',
      responsibilities: [
        'Deployed, managed, and monitored Azure services including Virtual Machines, Storage Accounts, Azure AD, Azure SQL, Azure App Service, and Azure Functions',
        'Designed and implemented Azure solutions using Infrastructure as Code (IaC) tools like ARM templates, Azure CLI, and Azure PowerShell',
        'Developed and deployed Dockerized applications using Azure Kubernetes Service (AKS) to enhance scalability and efficiency',
        'Configured Azure DevOps for Continuous Integration and utilized Jenkins for builds across various environments',
        'Led cost-effective migration of on-premises infrastructure to Azure, optimizing cloud expenses through strategic resource management',
        'Implemented Azure backup solutions and configured Azure Site Recovery (ASR) to ensure business continuity',
        'Utilized Azure Monitor, Datadog, and New Relic for comprehensive monitoring and management of cloud infrastructure'
      ]
    },
    {
      title: 'Software Engineer',
      company: 'Namchey Pvt Ltd',
      location: 'Nepal',
      period: 'Jan 2018 - Dec 2020',
      type: 'Full-time',
      responsibilities: [
        'Developed Android mobile applications using Java, XML, and SQLite, ensuring seamless user experiences',
        'Designed and implemented iOS applications using Swift and Xcode with intuitive user interfaces',
        'Conducted thorough testing and debugging to ensure application stability across multiple devices',
        'Successfully deployed applications on Google Play Store and App Store following submission guidelines',
        'Stayed updated on latest industry trends and emerging technologies in mobile application development'
      ]
    },
    {
      title: 'Azure Cloud Engineer',
      company: 'EZ TEC INC',
      location: 'Canada',
      period: 'Aug 2013 - Sep 2017',
      type: 'Full-time',
      responsibilities: [
        'Managed common Azure services including Virtual Machines, Databases, Storage, and Virtual Networks',
        'Created Virtual Machines through PowerShell scripts and Azure portal, providing IaaS support to clients',
        'Configured Docker containers and created Docker files for different environments',
        'Automated Azure infrastructure deployments using DevOps, Azure DSC, and PowerShell DSC',
        'Resolved Azure connectivity, performance, and availability issues using monitoring tools'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-4">Professional Experience</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Over 8 years of experience in cloud engineering, DevOps, and software development.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-zinc-800 mb-2">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-4">
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-2" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-700 lg:ml-4">
                  {exp.type}
                </span>
              </div>

              <div className="space-y-3">
                {exp.responsibilities.map((responsibility, respIndex) => (
                  <div key={respIndex} className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-4 mt-2 flex-shrink-0"></span>
                    <p className="text-slate-600 leading-relaxed">{responsibility}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;