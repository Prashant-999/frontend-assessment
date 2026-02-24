import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-2">
      <button 
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="p-2 rounded border border-gray-200 text-gray-400 disabled:opacity-50 hover:bg-gray-50 transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-all",
            currentPage === page 
              ? "bg-blue-600 text-white" 
              : "text-gray-600 hover:bg-gray-50"
          )}
        >
          {page}
        </button>
      ))}

      {totalPages > 5 && <span className="text-gray-400">...</span>}
      {totalPages > 5 && (
        <button
          onClick={() => onPageChange(totalPages)}
          className={cn(
            "w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-all",
            currentPage === totalPages 
              ? "bg-blue-600 text-white" 
              : "text-gray-600 hover:bg-gray-50"
          )}
        >
          {totalPages}
        </button>
      )}

      <button 
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="p-2 rounded border border-gray-200 text-gray-400 disabled:opacity-50 hover:bg-gray-50 transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
};
