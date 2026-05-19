// src/context/AuthContext.jsx
// Context API for authentication — demonstrates: Provider, useContext, avoid prop drilling

import { createContext, useContext, useState, useEffect } from "react";

// Step 1: Create the context
const AuthContext = createContext(null);

// Dummy credentials (mock auth)
const DUMMY_USER = {
  email: "student@eduverse.com",
  password: "123456",
  name: "Arjun Reddy",
  avatar: "AR",
  role: "Student",
  joinedDate: "January 2024",
};

// Step 2: Create the Provider component
export function AuthProvider({ children }) {
  // State: user object and loading flag
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Saved colleges and courses (bookmarks) — stored in state + localStorage
  const [savedColleges, setSavedColleges] = useState([]);
  const [savedCourses, setSavedCourses] = useState([]);

  // useEffect: Restore auth state from localStorage on app load
  useEffect(() => {
    const token = localStorage.getItem("eduverse_token");
    const storedUser = localStorage.getItem("eduverse_user");
    const storedColleges = localStorage.getItem("eduverse_saved_colleges");
    const storedCourses = localStorage.getItem("eduverse_saved_courses");

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedColleges) setSavedColleges(JSON.parse(storedColleges));
    if (storedCourses) setSavedCourses(JSON.parse(storedCourses));

    setLoading(false);
  }, []);

  // useEffect: Persist savedColleges to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("eduverse_saved_colleges", JSON.stringify(savedColleges));
  }, [savedColleges]);

  // useEffect: Persist savedCourses to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("eduverse_saved_courses", JSON.stringify(savedCourses));
  }, [savedCourses]);

  // LOGIN function — mock JWT token generation
  const login = (email, password) => {
    if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
      const mockToken = `mock_jwt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const userData = { ...DUMMY_USER };
      delete userData.password; // Don't store password

      localStorage.setItem("eduverse_token", mockToken);
      localStorage.setItem("eduverse_user", JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  // LOGOUT function
  const logout = () => {
    localStorage.removeItem("eduverse_token");
    localStorage.removeItem("eduverse_user");
    setUser(null);
  };

  // SIGNUP function — mock registration
  const signup = (name, email, password) => {
    // In real app, this would call an API
    const mockToken = `mock_jwt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newUser = {
      name,
      email,
      avatar: name.slice(0, 2).toUpperCase(),
      role: "Student",
      joinedDate: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };
    localStorage.setItem("eduverse_token", mockToken);
    localStorage.setItem("eduverse_user", JSON.stringify(newUser));
    setUser(newUser);
    return { success: true };
  };

  // Toggle save/unsave a college (demonstrates updating lists + immutability)
  const toggleSaveCollege = (college) => {
    setSavedColleges((prev) => {
      const exists = prev.find((c) => c.id === college.id);
      if (exists) {
        // Remove from list (filter returns a new array — immutability)
        return prev.filter((c) => c.id !== college.id);
      } else {
        // Add to list (spread creates new array — immutability)
        return [...prev, college];
      }
    });
  };

  // Toggle save/unsave a course
  const toggleSaveCourse = (course) => {
    setSavedCourses((prev) => {
      const exists = prev.find((c) => c.id === course.id);
      if (exists) {
        return prev.filter((c) => c.id !== course.id);
      } else {
        return [...prev, course];
      }
    });
  };

  // Check if a college is saved
  const isCollegeSaved = (id) => savedColleges.some((c) => c.id === id);

  // Check if a course is saved
  const isCourseSaved = (id) => savedCourses.some((c) => c.id === id);

  // Value object passed to all consumers
  const value = {
    user,
    loading,
    login,
    logout,
    signup,
    savedColleges,
    savedCourses,
    toggleSaveCollege,
    toggleSaveCourse,
    isCollegeSaved,
    isCourseSaved,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Step 3: Custom hook for consuming the context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}

export default AuthContext;
