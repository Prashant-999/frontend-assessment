import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  School,
  Users,
  ShieldCheck,
  Settings,
  Plus,
  X,
  LogOut,
} from "lucide-react";
import { cn } from "../utils/cn";

const menuItems = [
  { icon: LayoutDashboard, label: "Institute Management", path: "/institute" },
  { icon: School, label: "School Management", path: "/dashboard" },
  { icon: Users, label: "User Management", path: "/users" },
  { icon: ShieldCheck, label: "Roles & Permissions", path: "/roles" },
  { icon: Settings, label: "Configuration", path: "/config", hasSubmenu: true },
  { icon: LogOut, label: "Logout", path: "/" },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-screen w-64 bg-white border-r border-gray-100 flex flex-col z-50 transition-transform duration-300 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-blue-600 font-bold text-xl"
            onClick={onClose}
          >
            <img
              src="/logo.jpg"
              style={{ width: "141px", height: "43px", maxWidth: "auto" }}
              alt="CyberX Logo"
            />
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-2 text-gray-400 hover:bg-gray-50 rounded-md"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 ">
          <p className="px-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            Global Admin
          </p>
          {menuItems.map((item) => (
            <div key={item.label}>
              <Link
                to={item.path}
                onClick={onClose}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all",
                  item.label === "Logout"
                    ? "text-red-600 hover:bg-red-50 hover:text-red-700"
                    : location.pathname === item.path
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "text-gray-600 hover:bg-gray-50",
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.hasSubmenu && <Plus size={14} />}
              </Link>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
