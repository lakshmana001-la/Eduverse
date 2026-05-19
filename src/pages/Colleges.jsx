// src/pages/Colleges.jsx
// All colleges listing page — demonstrates: filtering, search, Lists & Keys, useEffect

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, Building2, X } from "lucide-react";
import CollegeCard from "../components/CollegeCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import { colleges } from "../data/colleges";

// Filter options
const typeOptions = ["All", "IIT", "NIT", "IIIT", "Deemed University", "State University"];
const sortOptions = [
  { value: "ranking", label: "Ranking" },
  { value: "rating", label: "Rating" },
  { value: "placement", label: "Placement %" },
];

function Colleges() {
  const [searchParams] = useSearchParams();

  // Multiple state hooks
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("ranking");
  const [filteredColleges, setFilteredColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // useEffect: simulate data loading + apply filters
  useEffect(() => {
    setLoading(true);
    // Simulate async fetch
    const timer = setTimeout(() => {
      let result = [...colleges];

      // Filter by search query
      if (query) {
        result = result.filter(
          (c) =>
            c.name.toLowerCase().includes(query.toLowerCase()) ||
            c.location.toLowerCase().includes(query.toLowerCase()) ||
            c.type.toLowerCase().includes(query.toLowerCase())
        );
      }

      // Filter by type
      if (selectedType !== "All") {
        result = result.filter((c) => c.type === selectedType);
      }

      // Sort results
      result.sort((a, b) => {
        if (sortBy === "ranking") return a.ranking - b.ranking;
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "placement") return b.placement - a.placement;
        return 0;
      });

      setFilteredColleges(result);
      setLoading(false);
    }, 400);

    // Cleanup: clear timer if effect re-runs
    return () => clearTimeout(timer);
  }, [query, selectedType, sortBy]); // Dependency array

  // Reset all filters
  const resetFilters = () => {
    setQuery("");
    setSelectedType("All");
    setSortBy("ranking");
  };

  const hasActiveFilters = query || selectedType !== "All" || sortBy !== "ranking";

  return (
    <div className="min-h-screen pt-24 pb-16 hero-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">
            <Building2 className="w-4 h-4" /> Colleges
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
            Explore <span className="gradient-text">Indian Colleges</span>
          </h1>
          <p className="text-white/50 max-w-xl">
            Browse top IITs, NITs, IIITs, and premier private institutions with detailed rankings, fees, and placement data.
          </p>
        </motion.div>

        {/* Search + Filter bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar
              onSearch={(val) => setQuery(val)}
              placeholder="Search by name, location, or type..."
            />
          </div>
          <div className="flex gap-3">
            {/* Sort dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-glass px-4 py-3 cursor-pointer appearance-none min-w-[140px]"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value} className="bg-slate-900">
                  Sort: {o.label}
                </option>
              ))}
            </select>

            {/* Filter toggle button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                showFilters || selectedType !== "All"
                  ? "border-blue-500/50 text-blue-300 bg-blue-500/10"
                  : "border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Type filter pills — conditional rendering */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {typeOptions.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedType === type
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "glass text-white/60 hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </motion.div>
        )}

        {/* Active filters display + reset */}
        {hasActiveFilters && (
          <div className="flex items-center gap-3 mb-6">
            <span className="text-white/40 text-sm">Active filters:</span>
            {query && (
              <span className="badge-blue flex items-center gap-1.5">
                "{query}" <X className="w-3 h-3 cursor-pointer" onClick={() => setQuery("")} />
              </span>
            )}
            {selectedType !== "All" && (
              <span className="badge-purple flex items-center gap-1.5">
                {selectedType} <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedType("All")} />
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
            Showing <span className="text-white font-semibold">{filteredColleges.length}</span> colleges
          </p>
        )}

        {/* College grid — conditional: loader OR results OR empty state */}
        {loading ? (
          <Loader message="Fetching colleges..." />
        ) : filteredColleges.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <Building2 className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/50 font-semibold text-lg">No colleges found</p>
            <p className="text-white/30 text-sm mt-2">Try adjusting your search or filters</p>
            <button onClick={resetFilters} className="btn-primary mt-6">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {/* Map over list — Lists & Keys */}
            {filteredColleges.map((college, index) => (
              <CollegeCard key={college.id} college={college} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Colleges;
