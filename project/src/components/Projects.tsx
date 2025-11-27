import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'AKS Microservice',
      description: 'A comprehensive microservices architecture deployed on Azure Kubernetes Service (AKS) with automated CI/CD pipelines, monitoring, and scaling capabilities.',
      image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&h=300&fit=crop',
      github: 'https://github.com/Kdk22/aks_microservice',
      technologies: ['Azure Kubernetes Service', 'Docker', 'Microservices', 'CI/CD', 'Monitoring']
    },
    {
      title: 'WebApp Infrastructure as Code',
      description: 'Complete infrastructure automation for web applications using Terraform and Azure Resource Manager templates, including networking, security, and deployment automation.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=300&fit=crop',
      github: 'https://github.com/Kdk22/WebApp-Iac',
      technologies: ['Terraform', 'Azure ARM', 'Infrastructure as Code', 'Azure App Service', 'Networking']
    },
    {
      title: 'Azure Key Vault Integration',
      description: 'Secure secrets management solution using Azure Key Vault with automated rotation, access policies, and integration with various Azure services for enhanced security.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=300&fit=crop',
      github: 'https://github.com/Kdk22/AzureKeyVault',
      technologies: ['Azure Key Vault', 'Security', 'Access Management', 'PowerShell', 'Automation']
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-4">Featured Projects</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Here are some of my key projects showcasing cloud infrastructure, automation, and DevOps expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
                loading="lazy"
                width="600"
                height="300"
              />
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-slate-600 hover:text-indigo-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-lg p-2"
                  >
                    <Github className="w-5 h-5" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-slate-600 hover:text-indigo-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-lg p-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Details</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;