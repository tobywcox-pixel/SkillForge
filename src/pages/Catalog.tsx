import { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { COURSES, CATEGORIES } from '../data';
import { CourseCard } from '../components/CourseCard';
import { Level } from '../types';

export default function Catalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState<Level | 'All'>('All');
  const [sortBy, setSortBy] = useState('Popularity');

  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           course.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
      
      return matchesSearch && matchesCategory && matchesLevel;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return (a.discountPrice || a.price) - (b.discountPrice || b.price);
      if (sortBy === 'Price: High to Low') return (b.discountPrice || b.price) - (a.discountPrice || a.price);
      if (sortBy === 'Newest') return b.lastUpdated.localeCompare(a.lastUpdated);
      return b.studentCount - a.studentCount; // Popularity
    });
  }, [searchQuery, selectedCategory, selectedLevel, sortBy]);

  return (
    <div className="pt-24 sm:pt-32 pb-24 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 sm:mb-12">
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2 sm:mb-4 dark:text-white">Course Catalog</h1>
          <p className="text-xs sm:text-base text-gray-600 dark:text-gray-400">Browse our collection of expert-led courses and start learning today.</p>
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-3 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 mb-6 sm:mb-8 flex flex-col gap-3 sm:gap-6 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
          <div className="relative w-full">
            <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 sm:pl-11 pr-4 py-2.5 sm:py-4 bg-gray-50 border-none rounded-lg sm:rounded-xl text-sm sm:text-base focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-2 sm:gap-4 w-full">
            <div className="relative group w-full sm:w-auto flex-grow lg:flex-grow-0">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none w-full sm:w-48 pl-3 sm:pl-4 pr-10 py-2 sm:py-3 bg-gray-50 border-none rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-500 cursor-pointer dark:bg-gray-800 dark:text-gray-300"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
            </div>

            <div className="relative group w-full sm:w-auto flex-grow lg:flex-grow-0">
              <select 
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value as Level | 'All')}
                className="appearance-none w-full sm:w-48 pl-3 sm:pl-4 pr-10 py-2 sm:py-3 bg-gray-50 border-none rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-500 cursor-pointer dark:bg-gray-800 dark:text-gray-300"
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
            </div>

            <div className="relative group w-full sm:w-auto flex-grow lg:flex-grow-0">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none w-full sm:w-56 pl-3 sm:pl-4 pr-10 py-2 sm:py-3 bg-gray-50 border-none rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-500 cursor-pointer dark:bg-gray-800 dark:text-gray-300"
              >
                <option value="Popularity">Sort by: Popularity</option>
                <option value="Newest">Sort by: Newest</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-gray-500 font-medium dark:text-gray-400">
            Showing <span className="text-gray-900 font-bold dark:text-white">{filteredCourses.length}</span> courses
          </p>
          <button className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-white">
            <SlidersHorizontal size={16} />
            Advanced Filters
          </button>
        </div>

        {/* Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCourses.map((course) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400 dark:bg-gray-900 dark:text-gray-600">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 dark:text-white">No courses found</h3>
            <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters to find what you're looking for.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedLevel('All');
              }}
              className="mt-6 text-blue-600 font-bold hover:underline dark:text-blue-400"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
