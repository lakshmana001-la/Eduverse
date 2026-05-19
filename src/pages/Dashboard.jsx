// src/pages/Dashboard.jsx
// Protected dashboard — demonstrates: Context API, conditional rendering, state management

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import CollegeCard from "../components/CollegeCard";
import CourseCard from "../components/CourseCard";
import {
  LayoutDashboard,
  Bell,
  TrendingUp,
  Trophy,
  BookOpen,
  Building2,
  Target,
  Clock,
  Star,
  ChevronRight,
  Flame,
} from "lucide-react";
import { exams } from "../data/exams";

// Progress cards data
const progressItems = [
  { label: "Profile Completion", value: 80, color: "from-blue-500 to-blue-600" },
  { label: "Courses Progress", value: 45, color: "from-purple-500 to-purple-600" },
  { label: "Exam Readiness", value: 62, color: "from-green-500 to-green-600" },
];

function Dashboard() {
  const { user, savedColleges, savedCourses } = useAuth();
  const navigate = useNavigate();

  // State for active tab
  const [activeTab, setActiveTab] = useState("overview");

  // Notifications state — demonstrates updating objects in state
  const [notifications, setNotifications] = useState([
    { id: "n1", read: false, text: "JEE Advanced 2025 registration closes in 10 days!", type: "warning" },
    { id: "n2", read: false, text: "New course added: React.js Fundamentals — Check it out!", type: "info" },
    { id: "n3", read: true, text: "You saved IIT Hyderabad to your favourites.", type: "success" },
  ]);

  // useEffect: log dashboard visit to localStorage
  useEffect(() => {
    const visits = parseInt(localStorage.getItem("eduverse_dashboard_visits") || "0");
    localStorage.setItem("eduverse_dashboard_visits", (visits + 1).toString());
  }, []);

  // Mark notification as read — demonstrates updating objects in state
  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Upcoming exams (next 3)
  const upcomingExams = exams.slice(0, 3);

  const tabs = ["overview", "colleges", "courses", "exams"];

  return (
    <div className="flex min-h-screen pt-16">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4"
        >
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white">
              Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0]} 👋</span>
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Student since {user?.joinedDate} · {user?.role}
            </p>
          </div>

          {/* Notification bell */}
          <button className="relative p-3 glass rounded-xl hover:border-white/20 transition-all">
            <Bell className="w-5 h-5 text-white/60" />
            {/* Conditional badge */}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold capitalize whitespace-nowrap transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                  : "glass text-white/50 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ---- OVERVIEW TAB ---- */}
        {activeTab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Quick stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <Building2 className="w-5 h-5" />, label: "Saved Colleges", value: savedColleges.length, color: "text-blue-400", bg: "from-blue-600/10 to-blue-600/5" },
                { icon: <BookOpen className="w-5 h-5" />, label: "Saved Courses", value: savedCourses.length, color: "text-purple-400", bg: "from-purple-600/10 to-purple-600/5" },
                { icon: <Target className="w-5 h-5" />, label: "Exams Tracked", value: 3, color: "text-green-400", bg: "from-green-600/10 to-green-600/5" },
                { icon: <Flame className="w-5 h-5" />, label: "Day Streak", value: 7, color: "text-orange-400", bg: "from-orange-600/10 to-orange-600/5" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`glass rounded-2xl p-5 bg-gradient-to-br ${stat.bg}`}
                >
                  <div className={`${stat.color} mb-3`}>{stat.icon}</div>
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-white/40 text-xs mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Progress Cards */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-bold mb-5 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" /> Your Progress
              </h2>
              <div className="space-y-5">
                {progressItems.map((item, i) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/70 text-sm">{item.label}</span>
                      <span className="text-white font-bold text-sm">{item.value}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: i * 0.2, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-bold mb-5 flex items-center gap-2">
                <Bell className="w-5 h-5 text-yellow-400" /> Notifications
                {unreadCount > 0 && (
                  <span className="bg-red-500/20 text-red-300 text-xs px-2 py-0.5 rounded-full border border-red-500/30">
                    {unreadCount} new
                  </span>
                )}
              </h2>
              <div className="space-y-3">
                {notifications.map((n) => (
                  <motion.div
                    key={n.id}
                    layout
                    className={`flex items-start gap-3 p-4 rounded-xl transition-all cursor-pointer ${
                      n.read ? "bg-white/3 opacity-60" : "bg-white/5 border border-white/10"
                    }`}
                    onClick={() => markRead(n.id)}
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        n.type === "warning"
                          ? "bg-yellow-400"
                          : n.type === "success"
                          ? "bg-green-400"
                          : "bg-blue-400"
                      } ${n.read ? "opacity-30" : ""}`}
                    />
                    <p className="text-white/70 text-sm flex-1">{n.text}</p>
                    {/* Conditional: show 'Mark read' only if unread */}
                    {!n.read && (
                      <span className="text-[10px] text-blue-400 whitespace-nowrap">Mark read</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Upcoming Exams */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-bold mb-5 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" /> Upcoming Exams
              </h2>
              <div className="space-y-3">
                {upcomingExams.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/8 transition-all"
                  >
                    <div>
                      <p className="text-white font-semibold text-sm">{exam.name}</p>
                      <p className="text-white/40 text-xs mt-0.5">{exam.conductedBy}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-blue-300 text-sm font-semibold">
                        {new Date(exam.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </p>
                      <span className={`badge badge-${exam.color === "blue" ? "blue" : "purple"} text-xs`}>
                        {exam.category}
                      </span>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => navigate("/exams")}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View All Exams <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ---- COLLEGES TAB ---- */}
        {activeTab === "colleges" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">
                Saved Colleges{" "}
                <span className="text-white/40 font-normal text-base">({savedColleges.length})</span>
              </h2>
              <button onClick={() => navigate("/colleges")} className="btn-ghost text-sm py-2 px-4">
                Explore More
              </button>
            </div>

            {/* Conditional: empty state vs list */}
            {savedColleges.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center">
                <Building2 className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <p className="text-white/50 font-semibold">No saved colleges yet</p>
                <p className="text-white/30 text-sm mt-1 mb-6">
                  Explore colleges and heart ❤️ the ones you like
                </p>
                <button onClick={() => navigate("/colleges")} className="btn-primary">
                  Browse Colleges
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedColleges.map((college, i) => (
                  <CollegeCard key={college.id} college={college} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ---- COURSES TAB ---- */}
        {activeTab === "courses" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">
                Saved Courses{" "}
                <span className="text-white/40 font-normal text-base">({savedCourses.length})</span>
              </h2>
              <button onClick={() => navigate("/courses")} className="btn-ghost text-sm py-2 px-4">
                Browse Courses
              </button>
            </div>

            {savedCourses.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center">
                <BookOpen className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <p className="text-white/50 font-semibold">No saved courses yet</p>
                <p className="text-white/30 text-sm mt-1 mb-6">
                  Bookmark 🔖 courses you want to study later
                </p>
                <button onClick={() => navigate("/courses")} className="btn-primary">
                  Browse Courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedCourses.map((course, i) => (
                  <CourseCard key={course.id} course={course} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ---- EXAMS TAB ---- */}
        {activeTab === "exams" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">Tracked Exams</h2>
              <button onClick={() => navigate("/exams")} className="btn-ghost text-sm py-2 px-4">
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {exams.slice(0, 4).map((exam, i) => (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl p-5 hover:border-white/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-bold">{exam.name}</h3>
                      <p className="text-white/40 text-xs mt-0.5">{exam.conductedBy}</p>
                    </div>
                    <span className="badge-blue">{exam.category}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/50">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      {new Date(exam.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
