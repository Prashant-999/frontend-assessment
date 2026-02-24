import React, { useState } from 'react';
import { MoreVertical, Edit, Eye, Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

interface ActionMenuProps {
  onEdit?: () => void;
  onView?: () => void;
  onDelete?: () => void;
}

export const ActionMenu: React.FC<ActionMenuProps> = ({ onEdit, onView, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
      >
        <MoreVertical size={18} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-20" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute left-full ml-2 top-0 w-40 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => { onEdit?.(); setIsOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Edit size={14} className="text-blue-500" />
              <span>Edit</span>
            </button>
            <button 
              onClick={() => { onView?.(); setIsOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Eye size={14} className="text-blue-500" />
              <span>View Details</span>
            </button>
            <button 
              onClick={() => { onDelete?.(); setIsOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2 text-xs text-red-500 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} />
              <span>Delete</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};
