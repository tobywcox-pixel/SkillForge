import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-white min-h-screen dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 tracking-tight mb-4 sm:mb-6 dark:text-white">
            Real Stories from <span className="text-blue-600 dark:text-blue-400">Real</span> Students.
          </h1>
          <p className="text-sm sm:text-xl text-gray-600 leading-relaxed dark:text-gray-400">
            See how SkillForge Academy has helped thousands of people transform their careers and achieve their professional goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-24">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-gray-50 p-6 sm:p-10 rounded-3xl border border-gray-100 relative group hover:bg-white hover:shadow-2xl hover:shadow-blue-50 transition-all duration-500 dark:bg-gray-900 dark:border-gray-800 dark:hover:bg-gray-800/50 dark:hover:shadow-none">
              <Quote className="absolute top-4 right-4 sm:top-6 sm:right-6 text-blue-100 group-hover:text-blue-200 transition-colors dark:text-blue-900/30 dark:group-hover:text-blue-900/50 w-12 h-12 sm:w-16 sm:h-16" />
              <div className="relative z-10">
                <div className="flex text-yellow-400 mb-6 sm:mb-8">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-base sm:text-lg italic mb-8 sm:mb-10 leading-relaxed dark:text-gray-300">"{t.content}"</p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white shadow-sm dark:border-gray-800"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-black text-gray-900 text-sm sm:text-base dark:text-white">{t.name}</h4>
                    <p className="text-xs sm:text-sm text-gray-500 font-medium dark:text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* Add more mock testimonials to fill the grid */}
          {[1, 2, 3].map((i) => (
            <div key={`extra-${i}`} className="bg-gray-50 p-6 sm:p-10 rounded-3xl border border-gray-100 relative group hover:bg-white hover:shadow-2xl hover:shadow-blue-50 transition-all duration-500 dark:bg-gray-900 dark:border-gray-800 dark:hover:bg-gray-800/50 dark:hover:shadow-none">
              <Quote className="absolute top-4 right-4 sm:top-6 sm:right-6 text-blue-100 group-hover:text-blue-200 transition-colors dark:text-blue-900/30 dark:group-hover:text-blue-900/50 w-12 h-12 sm:w-16 sm:h-16" />
              <div className="relative z-10">
                <div className="flex text-yellow-400 mb-6 sm:mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-base sm:text-lg italic mb-8 sm:mb-10 leading-relaxed dark:text-gray-300">
                  "The community support and high-quality video content made learning complex topics so much easier. I've recommended SkillForge to all my colleagues."
                </p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <img 
                    src={`https://picsum.photos/seed/user${i+10}/100/100`} 
                    alt="Student" 
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white shadow-sm dark:border-gray-800"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-black text-gray-900 text-sm sm:text-base dark:text-white">Student {i + 3}</h4>
                    <p className="text-xs sm:text-sm text-gray-500 font-medium dark:text-gray-500">Software Engineer</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-12 sm:py-20 border-y border-gray-100 dark:border-gray-800">
          <div className="text-center">
            <div className="text-3xl sm:text-5xl font-black text-gray-900 mb-1 sm:mb-2 dark:text-white">500k+</div>
            <div className="text-[10px] sm:text-sm text-gray-500 font-bold uppercase tracking-widest dark:text-gray-500">Active Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-5xl font-black text-gray-900 mb-1 sm:mb-2 dark:text-white">1,200+</div>
            <div className="text-[10px] sm:text-sm text-gray-500 font-bold uppercase tracking-widest dark:text-gray-500">Expert Courses</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-5xl font-black text-gray-900 mb-1 sm:mb-2 dark:text-white">4.9/5</div>
            <div className="text-[10px] sm:text-sm text-gray-500 font-bold uppercase tracking-widest dark:text-gray-500">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-5xl font-black text-gray-900 mb-1 sm:mb-2 dark:text-white">95%</div>
            <div className="text-[10px] sm:text-sm text-gray-500 font-bold uppercase tracking-widest dark:text-gray-500">Career Success</div>
          </div>
        </div>
      </div>
    </div>
  );
}
