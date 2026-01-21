
import React from 'react';
import { Smartphone, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MARVOREL<span className="text-blue-400"> STORE</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Your number one destination for quality laptops, smartphones and tech gadgets in Aba and nationwide. Affordable. Authentic. Fast.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-pink-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-300 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Shop All Tech</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Our Story</button></li>
              <li><button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors">FAQs</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact Support</button></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-6">Departments</h3>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Laptops (New/Used)</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Smartphones</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Computer Accessories</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Mobile Accessories</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>Aba, Abia State, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>+234 812 345 6789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>support@marvorelstore.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Marvorel Store – A subsidiary of Marvorel International Limited.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
