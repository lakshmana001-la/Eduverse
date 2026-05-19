// src/pages/Courses.jsx
// Courses listing page — demonstrates: search, filter, useEffect, Lists & Keys

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, SlidersHorizontal, X } from "lucide-react";
import CourseCard from "../components/CourseCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import { courses } from "../data/courses";

// Category filter options — unique categories from data
const categories = ["All", "Web Development", "Programming", "AI/ML", "Backend", "Design", "Cloud", "Database"];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

function Courses() {
  const [searchParams] = useSearchParams();

  // State: multiple useState hooks
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [showFreeOnly, setShowFreeOnly] = useState(searchParams.get("filter") === "free");
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // useEffect: filter courses whenever query or filters change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let result = [...courses];

      // Search filter
      if (query) {
        result = result.filter(
          (c) =>
            c.title.toLowerCase().includes(query.toLowerCase()) ||
            c.category.toLowerCase().includes(query.toLowerCase()) ||
            c.instructor.toLowerCase().includes(query.toLowerCase())
        );
      }

      // Category filter
      if (selectedCategory !== "All") {
        result = result.filter((c) => c.category === selectedCategory);
      }

      // Level filter
      if (selectedLevel !== "All") {
        result = result.filter((c) => c.level === selectedLevel);
      }

      // Free only filter
      if (showFreeOnly) {
        result = result.filter((c) => c.isFree);
      }

      setFilteredCourses(result);
      setLoading(false);
    }, 350);

    return () => clearTimeout(timer); // Cleanup
  }, [query, selectedCategory, selectedLevel, showFreeOnly]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setSelectedLevel("All");
    setShowFreeOnly(false);
  };

  const hasFilters =
    query || selectedCategory !== "All" || selectedLevel !== "All" || showFreeOnly;

  return (
    <div className="min-h-screen pt-24 pb-16 hero-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold uppercase tracking-widest mb-2">
            <GraduationCap className="w-4 h-4" /> Courses
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
            Learn <span className="gradient-text">In-Demand Skills</span>
          </h1>
          <p className="text-white/50 max-w-xl">
            Explore expert-led courses in web development, AI/ML, cloud, design and more — from beginner to advanced.
          </p>
        </motion.div>

        {/* Search + filter toggle */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar
              onSearch={setQuery}
              placeholder="Search courses, categories, instructors..."
            />
          </div>
          <div className="flex gap-3 flex-wrap">
            {/* Free toggle */}
            <button
              onClick={() => setShowFreeOnly(!showFreeOnly)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                showFreeOnly
                  ? "border-green-500/50 text-green-300 bg-green-500/10"
                  : "border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              🎁 Free Only
            </button>

            {/* Filter button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                showFilters || selectedCategory !== "All" || selectedLevel !== "All"
                  ? "border-purple-500/50 text-purple-300 bg-purple-500/10"
                  : "border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 space-y-4"
          >
            {/* Category pills */}
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-purple-600 text-white"
                        : "glass text-white/60 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Level pills */}
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Level</p>
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedLevel === level
                        ? "bg-blue-600 text-white"
                        : "glass text-white/60 hover:text-white"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Active filter chips */}
        {hasFilters && (
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span className="text-white/40 text-sm">Filters:</span>
            {query && (
              <span className="badge-purple flex items-center gap-1.5">
                "{query}" <X className="w-3 h-3 cursor-pointer" onClick={() => setQuery("")} />
              </span>
            )}
            {selectedCategory !== "All" && (
              <span className="badge-blue flex items-center gap-1.5">
                {selectedCategory} <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory("All")} />
              </span>
            )}
            {selectedLevel !== "All" && (
              <span className="badge-green flex items-center gap-1.5">
                {selectedLevel} <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedLevel("All")} />
              </span>
            )}
            {showFreeOnly && (
              <span className="badge-green flex items-center gap-1.5">
                Free Only <X className="w-3 h-3 cursor-pointer" onClick={() => setShowFreeOnly(false)} />
              </span>
            )}
            <button onClick={resetFilters} className="text-xs text-white/30 hover:text-white transition-colors">
              Clear all
            </button>
          </div>
        )}

        {/* Results count */}
        {!loading && (
          <p className="text-white/40 text-sm mb-6">
            Showing <span className="text-white font-semibold">{filteredCourses.length}</span> courses
          </p>
        )}

        {/* Courses grid — conditional rendering */}
        {loading ? (
          <Loader message="Loading courses..." />
        ) : filteredCourses.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <GraduationCap className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/50 font-semibold text-lg">No courses found</p>
            <p className="text-white/30 text-sm mt-2">Try adjusting your search or filters</p>
            <button onClick={resetFilters} className="btn-primary mt-6">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
