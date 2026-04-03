import { useState } from 'react';
import { ChevronDown, ChevronUp, PlayCircle } from 'lucide-react';
import { Module } from '../types';
import { cn } from '../lib/utils';

interface CurriculumAccordionProps {
  modules: Module[];
}

export function CurriculumAccordion({ modules }: CurriculumAccordionProps) {
  const [openModules, setOpenModules] = useState<string[]>([modules[0]?.id]);

  const toggleModule = (id: string) => {
    setOpenModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {modules.map((module, index) => (
        <div key={module.id} className="border border-gray-200 rounded-xl overflow-hidden dark:border-gray-800">
          <button
            onClick={() => toggleModule(module.id)}
            className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 bg-gray-50 hover:bg-gray-100 transition-colors text-left dark:bg-gray-900 dark:hover:bg-gray-800 gap-2 sm:gap-4"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-[10px] sm:text-sm font-bold text-gray-400 dark:text-gray-600 uppercase tracking-wider">Section {index + 1}</span>
              <h4 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">{module.title}</h4>
            </div>
            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
              <span className="text-[10px] sm:text-xs text-gray-500 font-medium dark:text-gray-500">{module.lessons.length} lessons</span>
              {openModules.includes(module.id) ? <ChevronUp size={18} className="dark:text-gray-400 sm:w-5 sm:h-5" /> : <ChevronDown size={18} className="dark:text-gray-400 sm:w-5 sm:h-5" />}
            </div>
          </button>
          
          {openModules.includes(module.id) && (
            <div className="bg-white divide-y divide-gray-100 dark:bg-gray-950 dark:divide-gray-800">
              {module.lessons.map((lesson) => (
                <div key={lesson.id} className="flex items-center justify-between p-3 sm:p-4 hover:bg-blue-50/30 transition-colors group dark:hover:bg-blue-900/10">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <PlayCircle size={16} className={cn("text-gray-400 group-hover:text-blue-600 dark:text-gray-600 dark:group-hover:text-blue-400 sm:w-[18px] sm:h-[18px]", lesson.isPreview && "text-blue-600 dark:text-blue-400")} />
                    <span className="text-xs sm:text-sm text-gray-700 font-medium dark:text-gray-300 line-clamp-1">{lesson.title}</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4">
                    {lesson.isPreview && (
                      <span className="text-[9px] sm:text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded dark:bg-blue-900/30 dark:text-blue-400">
                        Preview
                      </span>
                    )}
                    <span className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">{lesson.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
