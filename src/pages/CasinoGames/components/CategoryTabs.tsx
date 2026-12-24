import { LucideIcon } from 'lucide-react';
import React from 'react';
import { categoryIconMap } from '../constant';
import { cn, formatLabel } from '@/utils';

interface CategoryTabsProps {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (label: string) => void;
  className?: string;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex items-center overflow-x-auto gap-1 md:gap-2 mt-2 justify-start px-1.5 py-1 md:py-1.5 border-y-2 border-l-2 rounded-l border-primary-light',
        className
      )}
    >
      {categories.map((label, index) => (
        <button
          key={index}
          onClick={() => setSelectedCategory(label)}
          className={cn(
            'shadow min-w-[70px] md:min-w-[90px] flex-shrink-0 flex flex-col items-center md:gap-1 px-2 py-1.5 rounded-md border-2 text-sm transition font-medium',
            selectedCategory === label
              ? 'bg-black border-primary-light text-white'
              : 'border-primary-light text-black '
          )}
        >
          <img
            src={categoryIconMap[label] || '/images/casino/category/three-cards.svg'}
            alt=""
            className={cn(
              'w-5 h-5 md:w-6 md:h-6 transition',
              selectedCategory !== label && 'invert'
            )}
          />
          <span className="text-9 md:text-xs whitespace-nowrap">{formatLabel(label)}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
