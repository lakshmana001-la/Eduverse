// src/components/CollegeCard.jsx
// Reusable college card — demonstrates: props, conditional rendering, event handling

import { motion } from "framer-motion";
import { MapPin, Star, Trophy, IndianRupee, TrendingUp, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Props: college (object), index (number for stagger animation)
function CollegeCard({ college, index = 0 }) {
  const navigate = useNavigate();
  const { user, isCollegeSaved, toggleSaveCollege } = useAuth();

  const saved = isCollegeSaved(college.id);

  // Type badge color — conditional rendering with object lookup
  const typeColors = {
    IIT: "badge-blue",
    NIT: "badge-purple",
    IIIT: "badge-green",
    "Deemed University": "badge-yellow",
    "State University": "badge-blue",
  };

  const handleSave = (e) => {
    e.stopPropagation(); // prevent card click from firing
    if (!user) {
      navigate("/login");
      return;
    }
    toggleSaveCollege(college);
  };

  const handleCardClick = () => {
    navigate(`/colleges/${college.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -6, scale: 1.01 }}
      onClick={handleCardClick}
      className="glass rounded-2xl overflow-hidden cursor-pointer group hover:border-blue-500/30 transition-all duration-300"
    >
      {/* College Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={college.image}
          alt={college.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className={typeColors[college.type] || "badge-blue"}>
            {college.type}
          </span>
        </div>

        {/* Save / Bookmark button */}
        <button
          onClick={handleSave}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            saved
              ? "bg-red-500/80 text-white"
              : "bg-black/40 text-white/70 hover:bg-red-500/60 hover:text-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        </button>

        {/* Ranking badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
          <Trophy className="w-3.5 h-3.5 text-yellow-400" />
          <span className="text-xs text-yellow-300 font-semibold">Rank #{college.ranking}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-white text-base group-hover:text-blue-300 transition-colors line-clamp-1">
            {college.name}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="w-3.5 h-3.5 text-white/40" />
            <span className="text-white/50 text-xs">{college.location}</span>
          </div>
        </div>

        {/* Stats grid — renders data dynamically */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: <IndianRupee className="w-3 h-3" />, label: "Fees", value: college.fees },
            { icon: <TrendingUp className="w-3 h-3" />, label: "Placement", value: `${college.placement}%` },
            { icon: <Star className="w-3 h-3" />, label: "Rating", value: college.rating },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 rounded-xl p-2 text-center">
              <div className="flex items-center justify-center gap-1 text-blue-400 mb-1">
                {stat.icon}
                <span className="text-[10px] text-white/40">{stat.label}</span>
              </div>
              <p className="text-white text-xs font-semibold truncate">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* View Details CTA */}
        <button className="w-full py-2 text-xs font-semibold text-blue-400 border border-blue-500/30 rounded-xl hover:bg-blue-500/10 transition-colors">
          View Details →
        </button>
      </div>
    </motion.div>
  );
}

export default CollegeCard;
