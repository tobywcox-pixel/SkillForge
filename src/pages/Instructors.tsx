import { Link } from 'react-router-dom';
import { Star, Users, Play, ArrowRight } from 'lucide-react';
import { INSTRUCTORS } from '../data';

export default function Instructors() {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-gray-50 min-h-screen dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 tracking-tight mb-4 sm:mb-6 dark:text-white">
            Learn from the <span className="text-blue-600 dark:text-blue-400">Best</span>.
          </h1>
          <p className="text-sm sm:text-xl text-gray-600 leading-relaxed dark:text-gray-400">
            Our instructors are world-class experts, industry leaders, and passionate educators dedicated to your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSTRUCTORS.map((instructor) => (
            <div key={instructor.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all group dark:bg-gray-900 dark:border-gray-800 dark:hover:border-gray-700">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <img 
                    src={instructor.avatar} 
                    alt={instructor.name} 
                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-50 group-hover:border-blue-100 transition-colors dark:border-gray-800 dark:group-hover:border-blue-900"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full shadow-lg dark:bg-blue-500">
                    <Star size={16} fill="currentColor" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-1 dark:text-white">{instructor.name}</h3>
                <p className="text-sm text-blue-600 font-bold uppercase tracking-widest mb-4 dark:text-blue-400">{instructor.role}</p>
                
                <div className="flex items-center gap-6 mb-6 py-4 border-y border-gray-50 w-full justify-center dark:border-gray-800">
                  <div className="text-center">
                    <div className="text-lg font-black text-gray-900 dark:text-white">{instructor.rating}</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase dark:text-gray-500">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-black text-gray-900 dark:text-white">{(instructor.students / 1000).toFixed(1)}k</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase dark:text-gray-500">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-black text-gray-900 dark:text-white">{instructor.courses}</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase dark:text-gray-500">Courses</div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-8 line-clamp-3 dark:text-gray-400">
                  {instructor.bio}
                </p>

                <Link 
                  to={`/courses?instructor=${instructor.id}`}
                  className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                >
                  View Courses
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Join as Instructor */}
        <div className="mt-16 sm:mt-24 bg-blue-600 rounded-3xl p-8 sm:p-12 text-center text-white dark:bg-blue-700">
          <h2 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">Become an Instructor</h2>
          <p className="text-sm sm:text-base text-blue-100 mb-8 sm:mb-10 max-w-2xl mx-auto dark:text-blue-200">
            Share your knowledge with a global audience and earn money while doing what you love. Join our community of 500+ educators.
          </p>
          <button className="w-full sm:w-auto px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800">
            Apply to Teach
          </button>
        </div>
      </div>
    </div>
  );
}
