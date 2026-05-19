// src/components/CourseCard.jsx
// Reusable course card component

import { motion } from "framer-motion";
import { Clock, Star, Users, BookOpen, Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Props: course (object), index (number)
function CourseCard({ course, index = 0 }) {
  const navigate = useNavigate();
  const { user, isCourseSaved, toggleSaveCourse } = useAuth();

  const saved = isCourseSaved(course.id);

  // Level badge color — conditional with ternary
  const levelColor =
    course.level === "Beginner"
      ? "badge-green"
      : course.level === "Intermediate"
      ? "badge-yellow"
      : "badge-purple";

  const handleSave = (e) => {
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }
    toggleSaveCourse(course);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -5 }}
      className="glass rounded-2xl overflow-hidden group hover:border-purple-500/30 transition-all duration-300"
    >
      {/* Course Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />

        {/* Level badge */}
        <div className="absolute top-3 left-3">
          <span className={levelColor}>{course.level}</span>
        </div>

        {/* Free badge — conditional rendering */}
        {course.isFree && (
          <div className="absolute top-3 right-3">
            <span className="badge bg-green-500/80 text-white text-xs font-bold px-3 py-1 rounded-full">
              FREE
            </span>
          </div>
        )}

        {/* Bookmark button */}
        <button
          onClick={handleSave}
          className={`absolute bottom-3 right-3 p-2 rounded-full transition-all duration-300 ${
            saved
              ? "bg-purple-500/80 text-white"
              : "bg-black/40 text-white/70 hover:bg-purple-500/60 hover:text-white"
          }`}
        >
          <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <span className="text-purple-400 text-xs font-semibold uppercase tracking-wide">
          {course.category}
        </span>

        <h3 className="font-bold text-white text-sm leading-tight line-clamp-2 group-hover:text-purple-300 transition-colors">
          {course.title}
        </h3>

        <p className="text-white/40 text-xs">by {course.instructor}</p>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-white/50">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-blue-400" /> {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" /> {course.rating}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-green-400" /> {course.students.toLocaleString()}
          </span>
        </div>

        {/* Price & Enroll button */}
        <div className="flex items-center justify-between pt-1">
          <span className={`font-bold text-base ${course.isFree ? "text-green-400" : "text-white"}`}>
            {course.price}
          </span>
          <button className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl transition-all duration-300 hover:scale-105">
            <BookOpen className="w-3.5 h-3.5" />
            Enroll
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default CourseCard;
