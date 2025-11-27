import React from 'react';
import { Cloud, Code, Server, Shield } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: Cloud,
      title: 'Cloud Architecture',
      description: 'Expert in designing and implementing scalable Azure cloud solutions'
    },
    {
      icon: Code,
      title: 'Infrastructure as Code',
      description: 'Proficient in Terraform, ARM templates, and PowerShell automation'
    },
    {
      icon: Server,
      title: 'DevOps & CI/CD',
      description: 'Experienced with Azure DevOps, Jenkins, and containerization'
    },
    {
      icon: Shield,
      title: 'Security & Monitoring',
      description: 'Skilled in Azure security, monitoring, and disaster recovery'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-4">About Me</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A dedicated Cloud Engineer with extensive experience in Azure cloud services, 
            infrastructure automation, and DevOps practices.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop"
              alt="Cloud Infrastructure"
              className="rounded-lg shadow-lg w-full h-80 object-cover"
              loading="lazy"
              width="600"
              height="400"
            />
          </div>
          
          <div>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              With over 8 years of experience in cloud engineering and software development, 
              I specialize in building robust, scalable, and secure cloud infrastructure on Microsoft Azure. 
              My expertise spans from infrastructure automation to application deployment and monitoring.
            </p>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              I'm passionate about leveraging cutting-edge technologies like Kubernetes, Terraform, 
              and DevOps practices to deliver efficient solutions that drive business growth and innovation.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <item.icon className="w-6 h-6 text-indigo-600 mt-1" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;