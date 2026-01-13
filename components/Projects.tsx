import React from 'react';
import { PROJECTS } from '../constants';
import { Server, Wifi, ShieldCheck, ArrowRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-dark relative overflow-hidden">
       {/* Decorative gradient */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Dự Án Tiêu Biểu</h2>
             <p className="text-gray-400">Các giải pháp đã triển khai thực tế cho doanh nghiệp và tổ chức.</p>
          </div>
          <div className="hidden md:block h-1 w-32 bg-secondary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div key={index} className="group relative bg-card rounded-2xl p-6 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col h-full">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                {index === 0 ? <ShieldCheck size={100} /> : index === 1 ? <Server size={100} /> : <Wifi size={100} />}
              </div>
              
              <div className="mb-4">
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
                  {project.year}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-300">Vai trò: {project.role}</span>
                <ArrowRight size={16} className="text-primary transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
