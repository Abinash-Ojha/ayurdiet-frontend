import React from "react";
import { Facebook, Instagram, Twitter, Linkedin, ArrowRight, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)',
          backgroundSize: '100px 100px'
        }}></div>
      </div>
      
      {/* Elegant Top Border */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent shadow-lg shadow-emerald-500/20"></div>
      
      <div className="container mx-auto px-6 lg:px-12 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Section - Enhanced */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/30 transition-all duration-300">
                <span className="text-white font-bold text-xl">🌿</span>
              </div>
              <h2 className="text-3xl font-bold text-white">
                Ayur<span className="text-emerald-400 bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">Diet</span>
              </h2>
            </div>
            
            <p className=" text-slate-300 leading-relaxed max-w-md text-base font-light ">
              Empowering healthcare with precision Ayurvedic nutrition planning. 
              Harmonizing ancient wisdom with modern dietary science for optimal wellness.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span>Trusted by 10,000+ healthcare professionals</span>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200 cursor-pointer">
                  <Mail size={16} className="text-emerald-500" />
                  <span>support@ayurdiet.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200 cursor-pointer">
                  <Phone size={16} className="text-emerald-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-lg font-semibold text-white relative">
              Quick Links
              <div className="w-8 h-0.5 bg-emerald-500 mt-2"></div>
            </h3>
            <div className="space-y-3">
              {["Home", "About", "Services", "Contact"].map((item, idx) => (
                <a
                  key={idx}
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="group flex items-center gap-2 text-slate-300 hover:text-emerald-400 text-sm transition-all duration-200 hover:translate-x-1"
                >
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-emerald-500" />
                  <span>{item}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-lg font-semibold text-white relative">
              Resources
              <div className="w-8 h-0.5 bg-emerald-500 mt-2"></div>
            </h3>
            <div className="space-y-3">
              {["Documentation", "API", "Support", "Blog"].map((item, idx) => (
                <a
                  key={idx}
                  href={`/${item.toLowerCase()}`}
                  className="group flex items-center gap-2 text-slate-300 hover:text-emerald-400 text-sm transition-all duration-200 hover:translate-x-1"
                >
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-emerald-500" />
                  <span>{item}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-3 space-y-6">
            <h3 className="text-lg font-semibold text-white relative">
              Stay Updated
              <div className="w-8 h-0.5 bg-emerald-500 mt-2"></div>
            </h3>
            <p className="text-slate-400 text-sm">
              Get the latest updates on Ayurvedic nutrition and wellness insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Social Media - Enhanced */}
        <div className="flex justify-center mt-12 mb-8">
          <div className="flex gap-4">
            {[
              { icon: Facebook, name: "Facebook", color: "hover:bg-blue-600" },
              { icon: Instagram, name: "Instagram", color: "hover:bg-pink-600" },
              { icon: Twitter, name: "Twitter", color: "hover:bg-sky-600" },
              { icon: Linkedin, name: "LinkedIn", color: "hover:bg-blue-700" },
            ].map(({ icon: Icon, name, color }, idx) => (
              <a
                key={idx}
                href="#"
                className={`w-11 h-11 bg-slate-800 hover:bg-emerald-600 ${color} rounded-xl flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/25 group`}
                title={name}
              >
                <Icon size={18} className="group-hover:scale-110 transition-transform duration-200" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section - Enhanced */}
        <div className="border-t border-slate-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <p>© {new Date().getFullYear()} AyurDiet. All rights reserved.</p>
            </div>
            <div className="flex gap-8">
              <a href="/privacy" className="hover:text-emerald-400 transition-colors duration-200 relative group">
                Privacy Policy
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
              </a>
              <a href="/terms" className="hover:text-emerald-400 transition-colors duration-200 relative group">
                Terms of Service
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;