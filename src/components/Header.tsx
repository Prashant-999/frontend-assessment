import React from "react";
import { useLocation } from "react-router-dom";
import { Bell, Menu } from "lucide-react";

const pathMap: Record<string, string> = {
  "/dashboard": "School Management",
  "/institute": "Institute Management",
  "/users": "User Management",
  "/roles": "Roles & Permissions",
  "/config": "Configuration",
};

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const location = useLocation();
  const activeLabel = pathMap[location.pathname] || "Dashboard";

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-400 hover:bg-gray-50 rounded-md transition-colors"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="hidden sm:inline">Home</span>
          <span className="text-gray-300 hidden sm:inline">&gt;</span>
          <span className="text-gray-500 font-medium truncate max-w-[150px] sm:max-w-none">
            {activeLabel}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-2 md:gap-3 pl-3 md:pl-6 border-l border-gray-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900">Global Admin</p>
            <p className="text-[10px] text-gray-400 font-medium">
              System Administrator
            </p>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-gray-200">
            <img
              src="/profile.jpg"
              alt="Admin"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
