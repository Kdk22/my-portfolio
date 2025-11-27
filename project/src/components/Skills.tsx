import React from 'react';
import { Cloud, Server, Code, Monitor, Wrench, Shield } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Cloud,
      title: 'Cloud Platforms',
      skills: ['Microsoft Azure', 'Azure Active Directory', 'Azure DevOps', 'Office365']
    },
    {
      icon: Wrench,
      title: 'Infrastructure Automation',
      skills: ['Terraform', 'Azure DSC', 'PowerShell DSC', 'ARM Templates']
    },
    {
      icon: Server,
      title: 'Containerization & Orchestration',
      skills: ['Azure Kubernetes Service', 'Docker', 'Container Registry', 'Helm']
    },
    {
      icon: Code,
      title: 'Scripting & Programming',
      skills: ['PowerShell', 'Python', 'Bash', 'YAML']
    },
    {
      icon: Monitor,
      title: 'Monitoring & Analytics',
      skills: ['Application Insights', 'Azure Monitor', 'Datadog', 'New Relic']
    },
    {
      icon: Shield,
      title: 'CI/CD & DevOps',
      skills: ['Azure DevOps', 'Jenkins', 'Git', 'Azure Pipelines']
    }
  ];

  const operatingSystems = ['Windows Server', 'Linux (Ubuntu/CentOS)', 'Windows 10/11'];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-4">Technical Skills</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A comprehensive toolkit of cloud technologies, automation tools, and DevOps practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <category.icon className="w-8 h-8 text-indigo-600 mr-3" />
                <h3 className="text-xl font-semibold text-zinc-800">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="text-slate-600 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-zinc-800 mb-6 text-center">Operating Systems</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {operatingSystems.map((os, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 font-medium"
              >
                {os}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;