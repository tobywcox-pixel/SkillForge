import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 dark:bg-black border-t dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Brand */}
          <div className="space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xl italic">
                S
              </div>
              <span className="text-xl font-black tracking-tighter text-white">
                SKILLFORGE<span className="text-blue-600">.</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Empowering learners worldwide with expert-led courses and career-ready skills. Forge your future today.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 sm:mb-6">Platform</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li><Link to="/courses" className="text-gray-400 hover:text-white transition-colors text-sm">Browse Courses</Link></li>
              <li><Link to="/instructors" className="text-gray-400 hover:text-white transition-colors text-sm">Our Instructors</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing Plans</Link></li>
              <li><Link to="/testimonials" className="text-gray-400 hover:text-white transition-colors text-sm">Success Stories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 sm:mb-6">Support</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 sm:mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get the latest course updates and career tips.</p>
            <form className="flex gap-2 max-w-sm mx-auto md:mx-0">
              <input 
                type="email" 
                placeholder="Email address"
                className="bg-gray-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © 2026 SkillForge Academy. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-gray-500 text-xs">Built with Passion for Education</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
