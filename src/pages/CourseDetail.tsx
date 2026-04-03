import { useParams, Link } from 'react-router-dom';
import { 
  Star, Users, Clock, BarChart, Calendar, Globe, 
  CheckCircle, Play, Share2, Heart, Award, ShieldCheck 
} from 'lucide-react';
import { COURSES, INSTRUCTORS } from '../data';
import { Rating } from '../components/Rating';
import { CurriculumAccordion } from '../components/CurriculumAccordion';
import { useState, useEffect } from 'react';

export default function CourseDetail() {
  const { id } = useParams();
  const course = COURSES.find(c => c.id === id);
  const instructor = INSTRUCTORS.find(i => i.id === course?.instructorId);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!course) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Link to="/courses" className="text-blue-600 font-bold mt-4 block">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-white dark:bg-gray-950">
      {/* Course Header / Hero */}
      <section className="bg-gray-900 text-white py-10 sm:py-16 lg:py-24 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <span className="px-2 py-0.5 sm:px-3 sm:py-1 bg-blue-600 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest rounded">
                  {course.category}
                </span>
                <span className="text-[9px] sm:text-[10px] sm:text-xs text-gray-400 font-medium">
                  Last updated {course.lastUpdated}
                </span>
              </div>
              <h1 className="text-xl sm:text-4xl lg:text-5xl font-black mb-3 sm:mb-6 leading-tight tracking-tight">
                {course.title}
              </h1>
              <p className="text-sm sm:text-xl text-gray-300 mb-5 sm:mb-8 max-w-2xl leading-relaxed">
                {course.tagline}
              </p>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 mb-5 sm:mb-8">
                <Rating rating={course.rating} count={course.reviewCount} className="text-white text-xs sm:text-sm" />
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-sm font-medium">
                  <Users size={14} className="text-blue-400 sm:w-[18px] sm:h-[18px]" />
                  <span>{course.studentCount.toLocaleString()} students</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img 
                  src={instructor?.avatar} 
                  alt={instructor?.name} 
                  className="w-10 h-10 rounded-full border-2 border-white/20"
                  referrerPolicy="no-referrer"
                />
                <span className="text-sm font-medium">
                  Created by <Link to={`/instructor/${instructor?.id}`} className="text-blue-400 hover:underline">{instructor?.name}</Link>
                </span>
              </div>
            </div>

            {/* Desktop Sidebar (Sticky) */}
            <div className="hidden lg:block relative">
              <div className="absolute top-0 left-0 right-0 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transform translate-y-0 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
                <div className="relative aspect-video group cursor-pointer">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gray-900 shadow-xl dark:bg-gray-800 dark:text-white">
                      <Play size={28} fill="currentColor" className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 text-center text-white text-xs font-bold uppercase tracking-widest">
                    Preview this course
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-4xl font-black text-gray-900 dark:text-white">
                      ${course.discountPrice || course.price}
                    </span>
                    {course.discountPrice && (
                      <span className="text-lg text-gray-400 line-through font-medium">
                        ${course.price}
                      </span>
                    )}
                    {course.discountPrice && (
                      <span className="text-sm font-bold text-green-600">
                        {Math.round((1 - course.discountPrice / course.price) * 100)}% OFF
                      </span>
                    )}
                  </div>

                  <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all mb-4 shadow-lg shadow-blue-100 dark:shadow-none">
                    Enroll Now
                  </button>
                  <button className="w-full py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-xl font-bold text-lg hover:border-gray-200 transition-all mb-6 dark:bg-transparent dark:text-white dark:border-gray-800 dark:hover:border-gray-700">
                    Add to Cart
                  </button>

                  <div className="text-center text-xs text-gray-500 font-medium mb-8">
                    30-Day Money-Back Guarantee
                  </div>

                  <div className="space-y-4">
                    <div className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 dark:text-white">This course includes:</div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <Play size={16} className="text-blue-600" />
                      <span>{course.duration} on-demand video</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <Award size={16} className="text-blue-600" />
                      <span>Certificate of completion</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <Globe size={16} className="text-blue-600" />
                      <span>Full lifetime access</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <ShieldCheck size={16} className="text-blue-600" />
                      <span>Access on mobile and TV</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-center gap-8 dark:border-gray-800">
                    <button className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
                      <Share2 size={18} /> Share
                    </button>
                    <button className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400">
                      <Heart size={18} /> Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          <div className="lg:col-span-2 space-y-10 sm:space-y-16">
            
            {/* What you'll learn */}
            <section className="p-5 sm:p-8 border border-gray-200 rounded-xl sm:rounded-2xl bg-gray-50/50 dark:bg-gray-900/50 dark:border-gray-800">
              <h2 className="text-lg sm:text-2xl font-black text-gray-900 mb-4 sm:mb-6 dark:text-white">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {course.whatYouWillLearn.map((item, i) => (
                  <div key={i} className="flex gap-2 sm:gap-3">
                    <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-0.5 sm:w-5 sm:h-5" />
                    <span className="text-[11px] sm:text-sm text-gray-700 leading-relaxed dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Description */}
            <section>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-4 sm:mb-6 dark:text-white">Description</h2>
              <div className="prose prose-blue max-w-none text-sm sm:text-base text-gray-700 leading-relaxed dark:text-gray-300">
                <p className="mb-4">{course.description}</p>
                <p>Whether you're looking to start a new career or level up your current skills, this course provides everything you need. We focus on practical, real-world examples that you can apply immediately to your projects.</p>
              </div>
            </section>

            {/* Curriculum */}
            <section>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">Course content</h2>
                <div className="text-xs sm:text-sm text-gray-500 font-medium dark:text-gray-400">
                  {course.curriculum.length} sections • {course.curriculum.reduce((acc, m) => acc + m.lessons.length, 0)} lectures • {course.duration} total length
                </div>
              </div>
              <CurriculumAccordion modules={course.curriculum} />
            </section>

            {/* Requirements */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-6 dark:text-white">Requirements</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                {course.requirements.map((req, i) => (
                  <li key={i} className="text-sm">{req}</li>
                ))}
              </ul>
            </section>

            {/* Instructor */}
            <section className="pt-10 sm:pt-16 border-t border-gray-100 dark:border-gray-800">
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-6 sm:mb-8 dark:text-white">Instructor</h2>
              <div className="flex flex-col md:flex-row gap-6 sm:gap-8">
                <div className="flex-shrink-0">
                  <img 
                    src={instructor?.avatar} 
                    alt={instructor?.name} 
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-gray-50 dark:border-gray-900"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-1 dark:text-blue-400">{instructor?.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium mb-4 dark:text-gray-400">{instructor?.role}</p>
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <Star size={14} className="text-yellow-400 fill-current sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm font-bold dark:text-white">{instructor?.rating} Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-gray-400 sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm font-bold dark:text-white">{instructor?.students.toLocaleString()} Students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Play size={14} className="text-gray-400 sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm font-bold dark:text-white">{instructor?.courses} Courses</span>
                    </div>
                  </div>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mb-6 dark:text-gray-300">
                    {instructor?.bio}
                  </p>
                  <Link to={`/instructor/${instructor?.id}`} className="inline-block px-6 py-2 border-2 border-gray-100 rounded-lg text-xs sm:text-sm font-bold hover:border-gray-300 transition-all dark:border-gray-800 dark:text-white dark:hover:border-gray-700">
                    View Instructor Profile
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar (Mobile) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 sm:p-4 z-40 flex items-center justify-between shadow-2xl dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
        <div>
          <div className="text-[10px] text-gray-500 font-bold uppercase dark:text-gray-500">Price</div>
          <div className="text-lg sm:text-xl font-black text-gray-900 dark:text-white">${course.discountPrice || course.price}</div>
        </div>
        <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg sm:rounded-xl font-bold text-sm sm:text-base">
          Enroll Now
        </button>
      </div>

      {/* Sticky Top Bar (Desktop) */}
      {isSticky && (
        <div className="hidden lg:block fixed top-0 left-0 right-0 bg-white border-b border-gray-200 py-3 z-50 animate-in slide-in-from-top duration-300 dark:bg-gray-900 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h4 className="font-bold text-gray-900 truncate max-w-md dark:text-white">{course.title}</h4>
              <div className="flex items-center gap-2">
                <Star size={14} className="text-yellow-400 fill-current" />
                <span className="text-xs font-bold dark:text-white">{course.rating}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">({course.reviewCount})</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-gray-900 dark:text-white">${course.discountPrice || course.price}</span>
                {course.discountPrice && <span className="text-sm text-gray-400 line-through">${course.price}</span>}
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all">
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
