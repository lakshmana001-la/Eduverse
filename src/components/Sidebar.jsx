// src/components/Sidebar.jsx
// Dashboard sidebar navigation

import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Building2,
  GraduationCap,
  FileText,
  Heart,
  Bookmark,
  LogOut,
  User,
  ChevronRight,
} from "lucide-react";

const sidebarLinks = [
  { path: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { path: "/colleges", label: "Colleges", icon: Building2 },
  { path: "/courses", label: "Courses", icon: GraduationCap },
  { path: "/exams", label: "Exams", icon: FileText },
];

function Sidebar() {
  const { user, logout, savedColleges, savedCourses } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <motion.aside
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden lg:flex flex-col w-64 min-h-screen pt-16 glass-strong border-r border-white/5"
    >
      <div className="flex flex-col flex-1 p-4 pt-6 space-y-1">
        {/* User profile section */}
        <div className="glass rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
              {user?.avatar || <User className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm truncate">{user?.name}</p>
              <p className="text-white/40 text-xs truncate">{user?.role}</p>
            </div>
          </div>
          {/* Stats summary */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div className="bg-white/5 rounded-xl p-2 text-center">
              <p className="text-white font-bold text-sm">{savedColleges.length}</p>
              <p className="text-white/40 text-[10px]">Saved Colleges</p>
            </div>
            <div className="bg-white/5 rounded-xl p-2 text-center">
              <p className="text-white font-bold text-sm">{savedCourses.length}</p>
              <p className="text-white/40 text-[10px]">Saved Courses</p>
            </div>
          </div>
        </div>

        {/* Nav links — rendered dynamically */}
        <div className="space-y-1">
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold px-3 pb-2">
            Navigation
          </p>
          {sidebarLinks.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group ${
                isActive(path)
                  ? "bg-blue-600/20 text-blue-300 border border-blue-500/20"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {/* Conditional: show chevron on active */}
              {isActive(path) && <ChevronRight className="w-4 h-4 text-blue-400" />}
            </Link>
          ))}
        </div>

        {/* Bookmarks section */}
        <div className="space-y-1 pt-4">
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-semibold px-3 pb-2">
            Bookmarks
          </p>
          <div className="flex items-center gap-3 px-3 py-2.5 text-white/50 text-sm">
            <Heart className="w-4 h-4 text-red-400" />
            <span>Saved Colleges</span>
            {/* Conditional: badge only if there are saved items */}
            {savedColleges.length > 0 && (
              <span className="ml-auto bg-red-500/20 text-red-300 text-xs px-2 py-0.5 rounded-full">
                {savedColleges.length}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 px-3 py-2.5 text-white/50 text-sm">
            <Bookmark className="w-4 h-4 text-purple-400" />
            <span>Saved Courses</span>
            {savedCourses.length > 0 && (
              <span className="ml-auto bg-purple-500/20 text-purple-300 text-xs px-2 py-0.5 rounded-full">
                {savedCourses.length}
              </span>
            )}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Logout button at bottom */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all mt-4"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
