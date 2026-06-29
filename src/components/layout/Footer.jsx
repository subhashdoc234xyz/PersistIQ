import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-glass-border bg-obsidian-dark py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-obsidian-accent rounded flex items-center justify-center text-xs font-bold">P</div>
              <span className="text-white font-bold text-lg">PersistIQ</span>
            </div>
            <p className="text-text-muted text-sm max-w-xs">
              AI-powered tools for deep-dive research and personalized learning paths. Built for those who never stop learning.
            </p>
          </div>

          <div className="flex justify-center gap-8 text-text-secondary text-sm">
            <a href="#" className="hover:text-obsidian-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-obsidian-accent transition-colors">Terms of Service</a>
          </div>

          <div className="flex justify-end gap-4 text-text-secondary">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all">
              <Github size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-text-muted text-xs">
          © {new Date().getFullYear()} PersistIQ. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
