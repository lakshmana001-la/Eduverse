// src/pages/Exams.jsx
// Exams page — demonstrates: countdown timers, useEffect cleanup, Lists & Keys

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText, Clock, Calendar, CheckCircle,
  BookOpen, ExternalLink, ChevronDown, ChevronUp,
} from "lucide-react";
import { exams } from "../data/exams";

// Color map for exam category badges
const colorMap = {
  blue: "badge-blue",
  indigo: "badge-blue",
  green: "badge-green",
  purple: "badge-purple",
  orange: "badge-yellow",
  teal: "badge-green",
  red: "badge-blue",
  pink: "badge-purple",
};

// Countdown timer hook — demonstrates useEffect with cleanup
function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const target = new Date(targetDate);
      const diff = target - now;

      if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
      }

      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
        expired: false,
      };
    };

    setTimeLeft(calculateTime());

    // useEffect with interval + cleanup
    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(interval); // Cleanup
  }, [targetDate]);

  return timeLeft;
}

// Countdown display sub-component
function CountdownTimer({ date }) {
  const time = useCountdown(date);

  if (time.expired) {
    return <span className="text-red-400 text-sm font-semibold">Exam Date Passed</span>;
  }

  return (
    <div className="flex gap-2">
      {[
        { label: "D", value: time.days },
        { label: "H", value: time.hours },
        { label: "M", value: time.minutes },
        { label: "S", value: time.seconds },
      ].map(({ label, value }) => (
        <div key={label} className="bg-white/10 rounded-lg px-2.5 py-1.5 text-center min-w-[44px]">
          <p className="text-white font-bold text-sm leading-none">
            {String(value).padStart(2, "0")}
          </p>
          <p className="text-white/40 text-[9px] mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
}

// Individual exam card
function ExamCard({ exam, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${
        exam.isFeatured ? "border border-blue-500/30 glow-blue" : ""
      }`}
    >
      {/* Featured badge */}
      {exam.isFeatured && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 text-center">
          ⭐ Featured Exam
        </div>
      )}

      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={colorMap[exam.color] || "badge-blue"}>{exam.category}</span>
              <span className="badge bg-white/10 text-white/50 text-xs">{exam.mode}</span>
            </div>
            <h3 className="text-white font-black text-xl">{exam.name}</h3>
            <p className="text-white/40 text-sm mt-0.5">{exam.fullName}</p>
          </div>

          {/* Countdown timer */}
          <div className="flex-shrink-0">
            <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">Time Left</p>
            <CountdownTimer date={exam.date} />
          </div>
        </div>

        {/* Exam meta info */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          {[
            { icon: <Calendar className="w-4 h-4 text-blue-400" />, label: "Exam Date", value: new Date(exam.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
            { icon: <Clock className="w-4 h-4 text-purple-400" />, label: "Duration", value: exam.duration },
            { icon: <FileText className="w-4 h-4 text-green-400" />, label: "Conducted by", value: exam.conductedBy },
          ].map((item) => (
            <div key={item.label} className="bg-white/5 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                {item.icon}
                <span className="text-white/40 text-[10px] uppercase tracking-wide">{item.label}</span>
              </div>
              <p className="text-white text-xs font-semibold leading-tight">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Registration deadline */}
        <div className="flex items-center gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl mb-4">
          <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
          <p className="text-yellow-300 text-sm">
            <span className="font-semibold">Registration Deadline:</span>{" "}
            {new Date(exam.registrationDeadline).toLocaleDateString("en-IN", {
              day: "numeric", month: "long", year: "numeric",
            })}
          </p>
        </div>

        {/* Expand/Collapse button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between px-4 py-3 glass rounded-xl text-sm text-white/60 hover:text-white transition-all"
        >
          <span className="font-medium">View Syllabus & Details</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Expandable section — conditional rendering */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 space-y-4"
          >
            {/* Syllabus list */}
            <div>
              <h4 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5" /> Syllabus
              </h4>
              <ul className="space-y-2">
                {exam.syllabus.map((topic) => (
                  <li key={topic} className="flex items-start gap-2 text-sm text-white/70">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            {/* Eligibility */}
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Eligibility</p>
              <p className="text-white/80 text-sm">{exam.eligibility}</p>
            </div>

            {/* Official link */}
            <a
              href={`https://${exam.importantLinks[0]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> {exam.importantLinks[0]}
            </a>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// Main Exams page component
function Exams() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Categories derived from data — demonstrates dynamic rendering
  const categories = ["All", ...new Set(exams.map((e) => e.category))];

  // Filter exams by category
  const filteredExams = selectedCategory === "All"
    ? exams
    : exams.filter((e) => e.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-16 hero-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-green-400 text-sm font-semibold uppercase tracking-widest mb-2">
            <FileText className="w-4 h-4" /> Entrance Exams
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
            Upcoming <span className="gradient-text">Exams 2025</span>
          </h1>
          <p className="text-white/50 max-w-xl">
            Stay updated on JEE, NEET, GATE, CAT and all major entrance exams with live countdowns, eligibility, and syllabus.
          </p>
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                  : "glass text-white/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Exams list */}
        <div className="space-y-6">
          {filteredExams.map((exam, index) => (
            <ExamCard key={exam.id} exam={exam} index={index} />
          ))}
        </div>

        {/* Empty state */}
        {filteredExams.length === 0 && (
          <div className="glass rounded-2xl p-16 text-center">
            <FileText className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/50">No exams found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Exams;
