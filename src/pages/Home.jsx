// src/pages/Home.jsx
// Home page — Hero, Search, Trending Courses, Colleges, Testimonials, Footer

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  GraduationCap,
  Building2,
  FileText,
  Star,
  ChevronRight,
  ArrowRight,
  Users,
  BookOpen,
  Trophy,
  TrendingUp,
  Zap,
  Shield,
  Globe,
  Quote,
} from "lucide-react";
import CollegeCard from "../components/CollegeCard";
import CourseCard from "../components/CourseCard";
import { colleges } from "../data/colleges";
import { courses } from "../data/courses";

// Stats data — rendered dynamically
const stats = [
  { icon: <Users className="w-6 h-6" />, value: "50,000+", label: "Students Enrolled", color: "text-blue-400" },
  { icon: <Building2 className="w-6 h-6" />, value: "500+", label: "Partner Colleges", color: "text-purple-400" },
  { icon: <BookOpen className="w-6 h-6" />, value: "200+", label: "Courses Available", color: "text-pink-400" },
  { icon: <Trophy className="w-6 h-6" />, value: "95%", label: "Placement Rate", color: "text-yellow-400" },
];

// Features data
const features = [
  { icon: <Zap />, title: "Smart Search", desc: "Find the perfect college or course in seconds with our intelligent search." },
  { icon: <Shield />, title: "Verified Data", desc: "All college data is verified and updated regularly from official sources." },
  { icon: <Globe />, title: "Pan-India Coverage", desc: "Explore IITs, NITs, IIITs, and hundreds of private institutions." },
  { icon: <TrendingUp />, title: "Career Guidance", desc: "Get insights on placements, packages, and career opportunities." },
];

// Testimonials
const testimonials = [
  {
    id: "t1",
    name: "Rahul Sharma",
    college: "IIT Hyderabad, 2024",
    text: "EduVerse helped me find the perfect college for my goals. The detailed placement data was incredibly useful!",
    avatar: "RS",
    rating: 5,
  },
  {
    id: "t2",
    name: "Priya Reddy",
    college: "BITS Pilani, 2024",
    text: "The exam section kept me on track with JEE preparation. I got into my dream college thanks to this platform!",
    avatar: "PR",
    rating: 5,
  },
  {
    id: "t3",
    name: "Arjun Mehta",
    college: "VIT Vellore, 2023",
    text: "The course recommendations and comparison tools are absolutely brilliant. 10/10 would recommend to all students.",
    avatar: "AM",
    rating: 5,
  },
];

// Animated text words for hero
const heroWords = ["Explore Colleges", "Discover Courses", "Ace Your Exams", "Shape Your Future"];

function Home() {
  const navigate = useNavigate();

  // State for search query
  const [searchQuery, setSearchQuery] = useState("");

  // State for animated heading word index
  const [wordIndex, setWordIndex] = useState(0);

  // useEffect: rotate hero words with interval (cleanup function demo)
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2500);

    // Cleanup: clear interval when component unmounts
    return () => clearInterval(interval);
  }, []);

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/colleges?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Show only top 4 colleges on home page
  const featuredColleges = colleges.slice(0, 4);

  // Show only top 3 courses
  const trendingCourses = courses.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* ======================== HERO SECTION ======================== */}
      <section className="relative pt-24 pb-20 hero-bg overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 border border-blue-500/30"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/70 text-sm font-medium">India's #1 Education Platform</span>
          </motion.div>

          {/* Animated heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-4 leading-tight"
          >
            Your Gateway to
          </motion.h1>

          {/* Animated rotating word */}
          <div className="h-16 sm:h-20 md:h-24 flex items-center justify-center mb-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-4xl sm:text-5xl md:text-7xl font-black gradient-text block"
              >
                {heroWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Explore top Indian colleges, find the best courses, track entrance exams, and plan your dream career — all in one place.
          </motion.p>

          {/* Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-center gap-3 max-w-2xl mx-auto mb-12"
          >
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, courses, exams..."
                className="input-glass pl-12 py-4 text-base"
              />
            </div>
            <button type="submit" className="btn-primary py-4 px-8 w-full sm:w-auto whitespace-nowrap">
              Search Now
            </button>
          </motion.form>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { label: "IIT Colleges", path: "/colleges?q=IIT" },
              { label: "NIT Colleges", path: "/colleges?q=NIT" },
              { label: "JEE 2025", path: "/exams" },
              { label: "Free Courses", path: "/courses?filter=free" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="text-xs text-white/50 hover:text-blue-300 flex items-center gap-1 px-3 py-1.5 glass rounded-full border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <ChevronRight className="w-3 h-3" />
                {item.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ======================== STATS SECTION ======================== */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Map over stats array — demonstrates Lists & Keys */}
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center group hover:border-white/20 transition-all"
              >
                <div className={`inline-flex p-3 rounded-xl bg-white/5 ${stat.color} mb-3 group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
                <p className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-white/50 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== FEATURED COLLEGES ======================== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-2"
              >
                Top Institutions
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-black text-white"
              >
                Featured Indian Colleges
              </motion.h2>
            </div>
            <button
              onClick={() => navigate("/colleges")}
              className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* College cards grid — Lists & Keys */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredColleges.map((college, index) => (
              <CollegeCard key={college.id} college={college} index={index} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <button onClick={() => navigate("/colleges")} className="btn-ghost">
              View All Colleges →
            </button>
          </div>
        </div>
      </section>

      {/* ======================== TRENDING COURSES ======================== */}
      <section className="py-20 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-purple-400 font-semibold text-sm uppercase tracking-widest mb-2"
              >
                🔥 Trending Now
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-black text-white"
              >
                Popular Courses
              </motion.h2>
            </div>
            <button
              onClick={() => navigate("/courses")}
              className="hidden sm:flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-semibold transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trendingCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================== FEATURES SECTION ======================== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-white mb-4"
            >
              Why Choose <span className="gradient-text">EduVerse?</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:border-blue-500/20 transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-xl flex items-center justify-center text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== TESTIMONIALS ======================== */}
      <section className="py-20 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-white mb-4"
            >
              Student <span className="gradient-text">Success Stories</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-white/20 transition-all"
              >
                <Quote className="w-8 h-8 text-blue-400/50 mb-4" />
                <p className="text-white/70 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.college}</p>
                  </div>
                  <div className="ml-auto flex">
                    {/* Render stars dynamically */}
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CTA SECTION ======================== */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 pointer-events-none" />
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 relative">
              Ready to Start Your <span className="gradient-text">Journey?</span>
            </h2>
            <p className="text-white/60 mb-8 relative">
              Join 50,000+ students who found their dream college using EduVerse.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
              <button onClick={() => navigate("/signup")} className="btn-primary text-base py-3 px-8">
                Get Started Free
              </button>
              <button onClick={() => navigate("/colleges")} className="btn-ghost text-base py-3 px-8">
                Explore Colleges
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================== FOOTER ======================== */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold gradient-text">EduVerse</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                India's most comprehensive education platform helping students find their dream colleges and courses.
              </p>
            </div>
            {[
              { title: "Explore", links: ["Colleges", "Courses", "Exams", "Rankings"] },
              { title: "Resources", links: ["Blog", "Counseling", "Scholarships", "Career Guide"] },
              { title: "Company", links: ["About Us", "Contact", "Privacy Policy", "Terms of Use"] },
            ].map((section) => (
              <div key={section.title}>
                <h4 className="text-white font-semibold mb-4 text-sm">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-8 text-center">
            <p className="text-white/30 text-sm">© 2025 EduVerse. Built with ❤️ for Indian Students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
