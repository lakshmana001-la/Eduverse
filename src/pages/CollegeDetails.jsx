// src/pages/CollegeDetails.jsx
// Dynamic college detail page — demonstrates: useParams, dynamic routes, conditional rendering

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import {
  MapPin, Star, Trophy, ArrowLeft, Heart, ExternalLink,
  GraduationCap, Building2, Calendar, TrendingUp,
  IndianRupee, Users, CheckCircle, BookOpen,
} from "lucide-react";
import { colleges } from "../data/colleges";

function CollegeDetails() {
  // useParams — dynamic route parameter (/colleges/:id)
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isCollegeSaved, toggleSaveCollege } = useAuth();

  // State
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  // useEffect: fetch college by ID from local data
  useEffect(() => {
    setLoading(true);
    // Simulate async data load
    const timer = setTimeout(() => {
      const found = colleges.find((c) => c.id === id);
      setCollege(found || null);
      setLoading(false);
    }, 500);

    // Cleanup
    return () => clearTimeout(timer);
  }, [id]); // Re-run when id changes

  const saved = college ? isCollegeSaved(college.id) : false;

  const handleSave = () => {
    if (!user) { navigate("/login"); return; }
    toggleSaveCollege(college);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 hero-bg">
        <Loader message="Loading college details..." />
      </div>
    );
  }

  // Not found state — conditional rendering with if
  if (!college) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16 hero-bg text-center px-4">
        <Building2 className="w-16 h-16 text-white/20 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">College Not Found</h2>
        <p className="text-white/50 mb-6">The college you're looking for doesn't exist.</p>
        <button onClick={() => navigate("/colleges")} className="btn-primary">
          Back to Colleges
        </button>
      </div>
    );
  }

  const tabs = ["overview", "courses", "facilities", "recruiters"];

  return (
    <div className="min-h-screen pt-16 hero-bg pb-16">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={college.image}
          alt={college.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 glass px-4 py-2 rounded-xl text-white/80 hover:text-white text-sm font-medium transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Save button */}
        <button
          onClick={handleSave}
          className={`absolute top-6 right-6 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            saved
              ? "bg-red-500/80 text-white"
              : "glass text-white/80 hover:text-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
          {saved ? "Saved" : "Save"}
        </button>

        {/* Title over image */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 max-w-7xl mx-auto">
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="badge-blue">{college.type}</span>
                <span className="badge-green flex items-center gap-1">
                  <Trophy className="w-3 h-3" /> NIRF #{college.nirf}
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl font-black text-white">{college.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4 text-white/50" />
                <span className="text-white/60 text-sm">{college.location}</span>
                <span className="text-white/30">·</span>
                <Calendar className="w-4 h-4 text-white/50" />
                <span className="text-white/60 text-sm">Est. {college.established}</span>
              </div>
            </div>
            {/* Rating badge */}
            <div className="hidden sm:flex items-center gap-2 glass px-4 py-3 rounded-2xl">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="text-white font-bold text-lg">{college.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: <IndianRupee className="w-5 h-5" />, label: "Annual Fees", value: college.fees, color: "text-blue-400" },
            { icon: <TrendingUp className="w-5 h-5" />, label: "Placement Rate", value: `${college.placement}%`, color: "text-green-400" },
            { icon: <Users className="w-5 h-5" />, label: "Avg Package", value: college.avgPackage, color: "text-purple-400" },
            { icon: <Trophy className="w-5 h-5" />, label: "National Rank", value: `#${college.ranking}`, color: "text-yellow-400" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5 text-center">
              <div className={`${stat.color} flex justify-center mb-2`}>{stat.icon}</div>
              <p className="text-white font-bold text-lg">{stat.value}</p>
              <p className="text-white/40 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold capitalize whitespace-nowrap transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  : "glass text-white/50 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Overview */}
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-400" /> About
                  </h2>
                  <p className="text-white/60 leading-relaxed">{college.description}</p>
                </div>

                <div className="glass rounded-2xl p-6">
                  <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-purple-400" /> Accepted Exams
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {/* Render list dynamically — Lists & Keys */}
                    {college.acceptedExams.map((exam) => (
                      <span key={exam} className="badge-blue">{exam}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Courses */}
            {activeTab === "courses" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-4">Programs Offered</h2>
                <div className="grid grid-cols-2 gap-3">
                  {college.courses.map((course) => (
                    <div key={course} className="flex items-center gap-2 bg-white/5 rounded-xl p-3">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-white/70 text-sm">{course}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Facilities */}
            {activeTab === "facilities" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-4">Campus Facilities</h2>
                <div className="space-y-3">
                  {college.facilities.map((facility, i) => (
                    <motion.div
                      key={facility}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-center gap-3 p-3 bg-white/5 rounded-xl"
                    >
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span className="text-white/70 text-sm">{facility}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Recruiters */}
            {activeTab === "recruiters" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-4">Top Recruiters</h2>
                <div className="grid grid-cols-2 gap-3">
                  {college.topRecruiters.map((company) => (
                    <div key={company} className="flex items-center gap-2 bg-white/5 rounded-xl p-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-lg flex items-center justify-center text-xs font-bold text-white">
                        {company[0]}
                      </div>
                      <span className="text-white/80 text-sm font-medium">{company}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar info card */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 space-y-4">
              <h3 className="text-white font-bold">Quick Info</h3>
              {[
                { label: "Type", value: college.type },
                { label: "Established", value: college.established },
                { label: "Location", value: college.location },
                { label: "Avg Package", value: college.avgPackage },
              ].map((info) => (
                <div key={info.label} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                  <span className="text-white/40 text-sm">{info.label}</span>
                  <span className="text-white text-sm font-semibold">{info.value}</span>
                </div>
              ))}
            </div>

            {/* Apply / Save CTA */}
            <div className="glass rounded-2xl p-6 space-y-3">
              <button
                onClick={handleSave}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                  saved
                    ? "bg-red-500/20 border border-red-500/30 text-red-300"
                    : "btn-primary"
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                {saved ? "Remove from Saved" : "Save College"}
              </button>
              <button className="w-full btn-ghost flex items-center justify-center gap-2 py-3 text-sm">
                <ExternalLink className="w-4 h-4" /> Visit Website
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CollegeDetails;
