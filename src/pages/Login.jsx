// src/pages/Login.jsx
// Login page — demonstrates: controlled forms, event handling, Context API auth

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { BookOpen, Mail, Lock, LogIn, Eye, EyeOff, AlertCircle } from "lucide-react";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Controlled form state — multiple useState hooks
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect to the page the user was trying to visit, or dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  // Form submit handler — synthetic event
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload

    // Validation — if-else conditional
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");

    // Simulate network delay (useEffect with setTimeout)
    await new Promise((res) => setTimeout(res, 800));

    // Call login from context
    const result = login(email, password);

    if (result.success) {
      navigate(from, { replace: true }); // Redirect after login
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  // Fill demo credentials
  const fillDemo = () => {
    setEmail("student@eduverse.com");
    setPassword("123456");
    setError("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center hero-bg pt-16 px-4">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md relative"
      >
        {/* Card */}
        <div className="glass-strong rounded-3xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/25">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white mb-1">Welcome Back</h1>
            <p className="text-white/50 text-sm">Log in to your EduVerse account</p>
          </div>

          {/* Demo credentials hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-xl p-4 mb-6 border border-blue-500/20"
          >
            <p className="text-white/60 text-xs mb-2">🎓 <strong className="text-blue-400">Demo Credentials:</strong></p>
            <p className="text-white/50 text-xs">Email: <code className="text-blue-300">student@eduverse.com</code></p>
            <p className="text-white/50 text-xs">Password: <code className="text-blue-300">123456</code></p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-2 text-xs text-blue-400 hover:text-blue-300 underline transition-colors"
            >
              Click to auto-fill →
            </button>
          </motion.div>

          {/* Error message — conditional rendering */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4"
            >
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <p className="text-red-300 text-sm">{error}</p>
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email field */}
            <div>
              <label className="block text-white/60 text-xs font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} // Synthetic event
                  className="input-glass pl-11"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label className="block text-white/60 text-xs font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-glass pl-11 pr-11"
                  required
                />
                {/* Toggle password visibility */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit button — conditional loading state */}
            <button
              type="submit"
              disabled={loading}
              className={`btn-primary w-full flex items-center justify-center gap-2 py-3 mt-2 ${loading ? "opacity-70 cursor-not-allowed scale-100" : ""
                }`}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Signup link */}
          <p className="text-center text-white/40 text-sm mt-6">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
              Sign up free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
