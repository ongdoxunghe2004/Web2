import React from 'react';
import { EXPERIENCE, TEACHING_SUBJECTS, CORE_COMPETENCIES, PROFILE } from '../constants';
import { GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Kinh Nghiệm & Chuyên Môn</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Timeline Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-primary" />
              <h3 className="text-2xl font-bold text-white">Quá Trình Công Tác</h3>
            </div>
            <div className="space-y-8 border-l-2 border-white/10 ml-3 pl-8 relative">
              {EXPERIENCE.map((item, index) => (
                <div key={index} className="relative group">
                  <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-darker bg-gray-600 group-hover:bg-primary transition-colors"></span>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">{item.role}</span>
                    <span className="text-sm font-mono text-gray-400 bg-white/5 px-2 py-1 rounded">{item.period}</span>
                  </div>
                  <h4 className="text-md text-gray-300 font-medium mb-2">{item.organization}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
              
               {/* Education Highlight */}
               <div className="relative group pt-8">
                  <span className="absolute -left-[41px] top-9 h-5 w-5 rounded-full border-4 border-darker bg-secondary"></span>
                  <div className="p-4 bg-card/50 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-2 mb-2 text-secondary">
                        <GraduationCap size={20} />
                        <span className="font-bold">Học Vấn</span>
                    </div>
                    <h4 className="text-white font-semibold">{PROFILE.education.degree}</h4>
                    <p className="text-sm text-gray-400">{PROFILE.education.school}</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Skills Column */}
          <div>
             <div className="flex items-center gap-3 mb-8">
              <CheckCircle2 className="text-secondary" />
              <h3 className="text-2xl font-bold text-white">Năng Lực Cốt Lõi</h3>
            </div>
            
            <div className="mb-10">
                <div className="flex flex-wrap gap-3">
                    {CORE_COMPETENCIES.map((skill, idx) => (
                        <span key={idx} className="px-4 py-2 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-sm font-medium">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-green-400" />
              <h3 className="text-2xl font-bold text-white">Lĩnh Vực Giảng Dạy</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TEACHING_SUBJECTS.map((subject, idx) => {
                    const Icon = subject.icon;
                    return (
                        <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-white/5 hover:border-white/20 transition-all hover:bg-white/5">
                            <div className="p-2 bg-darker rounded-md text-gray-300">
                                <Icon size={18} />
                            </div>
                            <span className="text-gray-300 text-sm font-medium">{subject.name}</span>
                        </div>
                    );
                })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
