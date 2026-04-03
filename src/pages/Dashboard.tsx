import { Play, Clock, Award, BookOpen, TrendingUp, ChevronRight } from 'lucide-react';
import { COURSES } from '../data';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const enrolledCourses = COURSES.slice(0, 2).map(c => ({
    ...c,
    progress: Math.floor(Math.random() * 80) + 10,
    lastAccessed: '2 days ago'
  }));

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-gray-50 min-h-screen dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 sm:mb-12">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2 dark:text-white">Welcome back, Alex!</h1>
            <p className="text-xs sm:text-base text-gray-600 dark:text-gray-400">You've completed <span className="font-bold text-gray-900 dark:text-white">65%</span> of your weekly goal. Keep it up!</p>
          </div>
          <div className="flex gap-3 sm:gap-4 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3 sm:gap-4 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center dark:bg-orange-900/30">
                <TrendingUp size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-widest dark:text-gray-500">Streak</div>
                <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white">12 Days</div>
              </div>
            </div>
            <div className="flex-1 sm:flex-none bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3 sm:gap-4 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center dark:bg-blue-900/30">
                <Award size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-widest dark:text-gray-500">Points</div>
                <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white">2,450</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Enrolled Courses */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-gray-900 dark:text-white">Continue Learning</h2>
                <Link to="/courses" className="text-sm font-bold text-blue-600 hover:underline dark:text-blue-400">View all</Link>
              </div>
              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none dark:hover:border-gray-700">
                    <div className="w-full sm:w-48 aspect-video rounded-xl overflow-hidden flex-shrink-0">
                      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded dark:bg-blue-900/30 dark:text-blue-400">
                            {course.category}
                          </span>
                          <span className="text-xs text-gray-400 font-medium dark:text-gray-500">Last accessed {course.lastAccessed}</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 dark:text-white">{course.title}</h3>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-gray-500 dark:text-gray-500">Progress</span>
                            <span className="text-gray-900 dark:text-white">{course.progress}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden dark:bg-gray-800">
                            <div 
                              className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 flex items-center justify-between">
                        <Link 
                          to={`/course/${course.id}`}
                          className="px-6 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                        >
                          <Play size={16} fill="currentColor" />
                          Resume Lesson
                        </Link>
                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-black text-gray-900 mb-6 dark:text-white">Recommended for You</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {COURSES.slice(2, 4).map(course => (
                  <Link key={course.id} to={`/course/${course.id}`} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none dark:hover:border-gray-700">
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 dark:text-white">{course.title}</h4>
                      <div className="flex items-center gap-3 text-[10px] text-gray-500 font-bold uppercase dark:text-gray-500">
                        <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                        <span className="flex items-center gap-1"><BookOpen size={12} /> {course.level}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar: Stats & Achievements */}
          <div className="space-y-8">
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
              <h3 className="text-lg font-black text-gray-900 mb-6 dark:text-white">Learning Stats</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center dark:bg-blue-900/30">
                      <Clock size={16} />
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Hours Learned</span>
                  </div>
                  <span className="text-sm font-black text-gray-900 dark:text-white">42.5h</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-50 text-green-600 rounded-lg flex items-center justify-center dark:bg-green-900/30">
                      <Award size={16} />
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Certificates</span>
                  </div>
                  <span className="text-sm font-black text-gray-900 dark:text-white">4</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center dark:bg-purple-900/30">
                      <BookOpen size={16} />
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Courses Finished</span>
                  </div>
                  <span className="text-sm font-black text-gray-900 dark:text-white">6</span>
                </div>
              </div>
              <button className="w-full mt-8 py-3 bg-gray-50 text-gray-900 rounded-xl text-sm font-bold hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700">
                View Full Report
              </button>
            </section>

            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
              <h3 className="text-lg font-black text-gray-900 mb-6 dark:text-white">Recent Badges</h3>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center group cursor-help relative dark:bg-gray-800">
                    <Award size={24} className="text-gray-300 group-hover:text-blue-600 transition-colors dark:text-gray-600 dark:group-hover:text-blue-400" />
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Achievement {i}
                    </div>
                  </div>
                ))}
                <div className="aspect-square border-2 border-dashed border-gray-100 rounded-2xl flex items-center justify-center text-gray-300 dark:border-gray-800 dark:text-gray-700">
                  +12
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
