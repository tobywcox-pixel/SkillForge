import { Link } from 'react-router-dom';
import { Clock, BarChart, Users } from 'lucide-react';
import { Course, Instructor } from '../types';
import { Rating } from './Rating';
import { INSTRUCTORS } from '../data';
import { cn } from '../lib/utils';

interface CourseCardProps {
  course: Course;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  const instructor = INSTRUCTORS.find(i => i.id === course.instructorId);

  return (
    <Link 
      to={`/course/${course.id}`}
      className={cn(
        "group flex flex-col bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 dark:bg-gray-900 dark:border-gray-800 dark:shadow-none dark:hover:border-gray-700",
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider rounded text-gray-900 border border-gray-100 dark:bg-gray-800/90 dark:text-white dark:border-gray-700">
            {course.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors dark:text-white dark:group-hover:text-blue-400">
          {course.title}
        </h3>
        
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 dark:text-gray-400">
          {course.tagline}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <img 
            src={instructor?.avatar} 
            alt={instructor?.name}
            className="w-6 h-6 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <span className="text-xs text-gray-600 font-medium dark:text-gray-400">{instructor?.name}</span>
        </div>

        <Rating rating={course.rating} count={course.reviewCount} className="mb-4" />

        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between dark:border-gray-800">
          <div className="flex items-center gap-3 text-[11px] text-gray-500 font-medium uppercase tracking-wide dark:text-gray-500">
            <span className="flex items-center gap-1">
              <Clock size={12} /> {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BarChart size={12} /> {course.level}
            </span>
          </div>
          <div className="flex flex-col items-end">
            {course.discountPrice ? (
              <>
                <span className="text-xs text-gray-400 line-through dark:text-gray-600">${course.price}</span>
                <span className="text-lg font-black text-blue-600 dark:text-blue-400">${course.discountPrice}</span>
              </>
            ) : (
              <span className="text-lg font-black text-gray-900 dark:text-white">${course.price}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
