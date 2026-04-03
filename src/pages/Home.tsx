import { Link } from 'react-router-dom';
import { 
  ArrowRight, Play, CheckCircle, Star, Users, Award, TrendingUp, Search,
  Code, Palette, Briefcase, Megaphone, Camera, Music, DollarSign, HeartPulse,
  BookOpen, MonitorPlay, Trophy
} from 'lucide-react';
import { motion } from 'motion/react';
import { COURSES, TESTIMONIALS, INSTRUCTORS, CATEGORIES } from '../data';
import { CourseCard } from '../components/CourseCard';
import { Rating } from '../components/Rating';
import edu1 from '../assets/images/edu1.jpg';

const ICON_MAP: Record<string, any> = {
  Code,
  Palette,
  Briefcase,
  Megaphone,
  Camera,
  Music,
  DollarSign,
  HeartPulse
};

export default function Home() {
  const featuredCourses = COURSES.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-gray-950 pt-24 pb-16 lg:pt-32 lg:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 dark:bg-blue-900/30 dark:text-blue-400">
                <TrendingUp size={14} />
                New: AI-Powered Learning Paths
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-gray-900 leading-[0.95] sm:leading-[0.9] tracking-tighter mb-6 sm:mb-8 dark:text-white">
                FORGE YOUR FUTURE WITH <span className="text-blue-600">IN-DEMAND</span> SKILLS.
              </h1>
              <p className="text-base sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-lg leading-relaxed dark:text-gray-400">
                Join 500,000+ students mastering development, design, and business from world-class industry experts.
              </p>

              {/* Hero Search Bar */}
              <div className="relative max-w-xl mb-8 sm:mb-10 group">
                <div className="absolute inset-0 bg-blue-600/20 blur-xl rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl p-1.5 sm:p-2 shadow-xl shadow-gray-100/50 dark:shadow-none focus-within:border-blue-500 transition-all">
                  <div className="pl-3 sm:pl-4 text-gray-400">
                    <Search size={20} className="sm:w-[22px] sm:h-[22px]" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Search courses..."
                    className="flex-1 bg-transparent border-none focus:ring-0 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-gray-900 dark:text-white placeholder-gray-400 font-medium"
                  />
                  <button className="hidden sm:block px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                    Search
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/courses" 
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group dark:shadow-none"
                >
                  Browse Courses
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-xl font-bold text-lg hover:border-gray-300 transition-all flex items-center justify-center gap-2 dark:bg-gray-900 dark:text-white dark:border-gray-800 dark:hover:border-gray-700">
                  <Play size={20} fill="currentColor" />
                  Watch Preview
                </button>
              </div>
              <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white dark:border-gray-950 object-cover"
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-gray-600 dark:border-gray-950 dark:bg-gray-800 dark:text-gray-400">
                    +12k
                  </div>
                </div>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 text-center sm:text-left">
                  <span className="font-bold text-gray-900 dark:text-gray-300">4.9/5</span> rating from our global community
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src={edu1} 
                  alt="Sarah Jenkins - Senior Full Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl z-20 animate-bounce-slow dark:bg-gray-900 dark:shadow-none">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center dark:bg-green-900/30">
                    <Award size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase dark:text-gray-400">Certified</div>
                    <div className="text-xs sm:text-sm font-black text-gray-900 dark:text-white">Expert Instructor</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl z-20 dark:bg-gray-900 dark:shadow-none">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center dark:bg-orange-900/30">
                    <Users size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase dark:text-gray-400">Community</div>
                    <div className="text-xs sm:text-sm font-black text-gray-900 dark:text-white">500k+ Students</div>
                  </div>
                </div>
              </div>
              {/* Background Shapes */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 dark:bg-blue-900/20 rounded-full -z-10 blur-3xl opacity-50"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-4 dark:text-white">Explore Categories</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Find the perfect path for your career goals.</p>
            </div>
            <Link to="/courses" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all text-sm sm:text-base">
              View All Categories <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon];
              return (
                <Link 
                  key={cat.name}
                  to={`/courses?category=${cat.name}`}
                  className="bg-white p-6 rounded-2xl border border-gray-100 text-center hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all group dark:bg-gray-950 dark:border-gray-800 dark:hover:border-blue-900 dark:hover:shadow-none"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors dark:bg-gray-900 dark:group-hover:bg-blue-900/30">
                    {Icon && <Icon size={24} />}
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">{cat.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-4 dark:text-white">Featured Courses</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Our most popular and highly-rated learning experiences.</p>
            </div>
            <Link to="/courses" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all text-sm sm:text-base">
              Browse All Courses <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-950 overflow-hidden border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6 dark:bg-blue-900/30 dark:text-blue-400">
                The Process
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-[0.9] tracking-tighter mb-6 dark:text-white">
                HOW <span className="text-blue-600">SKILLFORGE</span> WORKS.
              </h2>
              <p className="text-base lg:text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                We've streamlined the learning experience to help you achieve your goals faster and more effectively.
              </p>
              <Link 
                to="/courses" 
                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
              >
                Start Your Journey <ArrowRight size={18} />
              </Link>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-1 gap-4">
              {[
                { 
                  step: '01', 
                  title: 'Choose Your Course', 
                  desc: 'Select from hundreds of expert-led courses in tech, design, and business. Filter by level, duration, and price.',
                  icon: BookOpen,
                  color: 'blue'
                },
                { 
                  step: '02', 
                  title: 'Learn at Your Pace', 
                  desc: 'Watch high-quality video lessons and complete hands-on projects anytime, anywhere. Our platform supports offline viewing.',
                  icon: MonitorPlay,
                  color: 'purple'
                },
                { 
                  step: '03', 
                  title: 'Apply & Get Certified', 
                  desc: 'Build your portfolio with real-world projects, earn a verified certificate, and take the next step in your career.',
                  icon: Trophy,
                  color: 'orange'
                },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900 transition-all"
                >
                  <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-xl sm:rounded-2xl bg-${item.color}-100 dark:bg-${item.color}-900/30 flex items-center justify-center text-${item.color}-600 dark:text-${item.color}-400 group-hover:scale-110 transition-transform`}>
                      <item.icon size={24} className="sm:w-8 sm:h-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 sm:gap-4 mb-2">
                        <span className="text-[10px] sm:text-sm font-black text-blue-600/30 dark:text-blue-400/20 font-mono tracking-tighter">
                          STEP {item.step}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                        {item.desc}
                      </p>
                    </div>
                    <div className="hidden md:block text-6xl font-black text-gray-200 dark:text-gray-800/50 select-none group-hover:text-blue-600/10 transition-colors">
                      {item.step}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-4 dark:text-white">Student Success Stories</h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Join thousands of successful graduates who have transformed their careers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                <div className="flex text-yellow-400 mb-4 sm:mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" className="sm:w-4 sm:h-4" />)}
                </div>
                <p className="text-sm sm:text-base text-gray-700 italic mb-6 sm:mb-8 leading-relaxed dark:text-gray-300">"{t.content}"</p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">{t.name}</h4>
                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-3xl p-8 lg:p-20 text-center text-white relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-black mb-6 lg:mb-8">Ready to Forge Your Future?</h2>
              <p className="text-lg lg:text-xl text-blue-100 mb-8 lg:mb-10">
                Start your learning journey today and get 20% off your first course with code <span className="font-bold text-white">FORGE20</span>.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/courses" className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all">
                  Get Started Now
                </Link>
                <Link to="/pricing" className="px-10 py-4 bg-blue-700 text-white rounded-xl font-bold text-lg hover:bg-blue-800 transition-all">
                  View Pricing
                </Link>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
