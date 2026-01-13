import React from 'react';
import { PROFILE } from '../constants';
import { Phone, Mail, MapPin, Github, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-darker border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Nguyễn Bá Hoàng</h2>
            <p className="text-gray-400 mb-6 max-w-sm">
              Sẵn sàng hợp tác trong các dự án đào tạo, tư vấn giải pháp mạng, bảo mật và triển khai hệ thống CNTT chuyên sâu.
            </p>
            <div className="flex gap-4">
                {/* Social Placeholders */}
                <a href="#" className="p-2 bg-card rounded-full text-gray-400 hover:text-white hover:bg-primary/20 transition-all"><Linkedin size={20} /></a>
                <a href="#" className="p-2 bg-card rounded-full text-gray-400 hover:text-white hover:bg-primary/20 transition-all"><Github size={20} /></a>
                <a href="#" className="p-2 bg-card rounded-full text-gray-400 hover:text-white hover:bg-primary/20 transition-all"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Liên Hệ</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={18} className="text-primary" />
                <a href={`tel:${PROFILE.phone}`} className="hover:text-white transition-colors">{PROFILE.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={18} className="text-primary" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">{PROFILE.email}</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin size={18} className="text-primary" />
                <span>{PROFILE.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Chứng Chỉ Chính</h3>
            <ul className="space-y-2 text-sm text-gray-400">
                <li>Microsoft MCT & MCSE</li>
                <li>Google Cybersecurity Professional</li>
                <li>Cisco CCNA & CCNP</li>
                <li>Vmware Cloud</li>
                <li>Master of Computer Science</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Nguyen Ba Hoang. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
