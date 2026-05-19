// src/App.jsx
// Main app — defines all routes using React Router DOM

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Colleges from "./pages/Colleges";
import CollegeDetails from "./pages/CollegeDetails";
import Courses from "./pages/Courses";
import Exams from "./pages/Exams";
import NotFound from "./pages/NotFound";

function App() {
  return (
    // AuthProvider wraps everything — Context API Provider pattern
    <AuthProvider>
      <BrowserRouter>
        {/* Navbar is always visible */}
        <Navbar />

        {/* Route definitions */}
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/colleges" element={<Colleges />} />
          {/* Dynamic route with path parameter :id */}
          <Route path="/colleges/:id" element={<CollegeDetails />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/exams" element={<Exams />} />

          {/* Protected route — only accessible when logged in */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
