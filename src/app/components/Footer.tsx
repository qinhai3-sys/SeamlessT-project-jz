import React from 'react';
import { Logo } from './Logo';
import { Twitter, Linkedin, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#0C182D] py-12 md:py-16 flex flex-col items-center justify-center relative overflow-hidden z-20" data-name="Footer">
      <div className="w-full max-w-[1440px] px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
        
        {/* Left Side: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Logo color="#FFFFFF" bottomColor="#FFFFFF" className="!w-[159px] !h-[50px] md:!w-[190px] md:!h-[60px]" />
          <p className="text-white/40 text-[14px] font-normal tracking-wide mt-2 md:mt-4">
            © 2026 SeamlessT. All rights reserved.
          </p>
        </div>

        {/* Right Side: Links & Social Icons */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Links */}
          <div className="flex items-center gap-6 md:gap-10 text-[14px] md:text-[15px] font-medium text-white/70">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}