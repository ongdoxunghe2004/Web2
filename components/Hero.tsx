import React from 'react';
import { PROFILE } from '../constants';
import { Shield, Award, Calendar } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-darker/50 to-darker"></div>
      
      {/* Decorative Circles */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-block px-4 py-1.5 mb-6 border border-primary/30 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase animate-pulse">
            Senior IT Expert
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-secondary">
              {PROFILE.name}
            </span>
            <span className="block text-2xl md:text-3xl text-gray-400 mt-2 font-light">
              {PROFILE.title}
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto md:mx-0 leading-relaxed">
            {PROFILE.tagline}. Chuyên gia đào tạo và tư vấn giải pháp với hơn 100 chứng chỉ công nghệ quốc tế.
          </p>

          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <a href="#contact" className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-black bg-primary hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              Liên hệ ngay
            </a>
            <a href="#certifications" className="px-8 py-3 border border-gray-600 text-base font-medium rounded-md text-gray-200 hover:bg-white/5 transition-colors">
              Xem chứng chỉ
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div className="flex items-center gap-3">
              <Calendar className="text-primary" size={28} />
              <div className="text-left">
                <div className="text-2xl font-bold text-white">20+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Năm kinh nghiệm</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-secondary" size={28} />
              <div className="text-left">
                <div className="text-2xl font-bold text-white">100+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Chứng chỉ Quốc tế</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="text-green-500" size={28} />
              <div className="text-left">
                <div className="text-2xl font-bold text-white">Master</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">Computer Science</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md relative">
          {/* Avatar / Image Placeholder Area */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-white/10 bg-card shadow-2xl group">
             {/* Gradient overlay nhẹ hơn để làm nổi bật khuôn mặt nhưng vẫn giữ style dark mode */}
             <div className="absolute inset-0 bg-gradient-to-tr from-darker/80 to-transparent z-10"></div>
             <img 
              src="/avatar.jpg" 
              alt="Nguyen Ba Hoang" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             />
             <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-darker/90 border-t border-white/10 backdrop-blur-sm">
                <p className="font-mono text-sm text-primary mb-1">&gt; System.Status</p>
                <div className="flex gap-2 text-xs text-gray-400 font-mono">
                  <span className="text-green-400">● Online</span>
                  <span>● Secure</span>
                  <span>● Verified</span>
                </div>
             </div>
          </div>
          {/* Decorative floating elements */}
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-card border border-white/10 rounded-lg flex items-center justify-center shadow-lg animate-bounce">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="MS" className="w-10 h-10" />
          </div>
          <div className="absolute top-1/2 -left-8 w-16 h-16 bg-card border border-white/10 rounded-full flex items-center justify-center shadow-lg">
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="w-8 h-8" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;