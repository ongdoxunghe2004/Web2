import React, { useState } from 'react';
import { CERTIFICATIONS } from '../constants';
import { Award, Check } from 'lucide-react';

const Certifications: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="certifications" className="py-20 bg-darker border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Thành tựu chuyên môn</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">Chứng Chỉ & Bằng Cấp Quốc Tế</h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Sở hữu hơn 100 chứng chỉ công nghệ uy tín từ các hãng hàng đầu thế giới như Microsoft, Google, Cisco, Vmware...
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CERTIFICATIONS.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === index
                  ? 'bg-primary text-black shadow-lg shadow-cyan-500/20'
                  : 'bg-card text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.vendor}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-card/30 rounded-3xl p-8 border border-white/10 min-h-[400px]">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {CERTIFICATIONS[activeTab].certs.map((cert, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-dark/50 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group">
                  <div className={`p-2 rounded-lg bg-darker border border-white/10 text-gray-400 group-hover:text-primary transition-colors`}>
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-base">{cert}</h4>
                    <div className="flex items-center gap-1 mt-1 text-xs text-green-400">
                        <Check size={12} />
                        <span>Verified</span>
                    </div>
                  </div>
                </div>
              ))}
           </div>
           
           {/* Visual Footer for Card */}
           <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                <div className="text-xs text-gray-500 font-mono">
                    VENDOR_ID: {CERTIFICATIONS[activeTab].vendor.toUpperCase().replace(/\s/g, '_')} // TOTAL: {CERTIFICATIONS[activeTab].certs.length}
                </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Certifications;
