// src/components/SearchBar.jsx
// Reusable search bar component — demonstrates: controlled input, event handling

import { useState } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

// Props: onSearch (callback), placeholder (string)
function SearchBar({ onSearch, placeholder = "Search...", className = "" }) {
  // Controlled input state
  const [query, setQuery] = useState("");

  // Synthetic event handler for input change
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // live search — call parent callback
  };

  // Clear button handler
  const handleClear = () => {
    setQuery("");
    onSearch(""); // reset search
  };

  // Form submit handler (prevents default browser behavior)
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative flex items-center ${className}`}
    >
      <Search className="absolute left-4 w-5 h-5 text-white/40 pointer-events-none" />
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="input-glass pl-12 pr-12"
      />
      {/* Conditional rendering: show clear button only when there's a query */}
      {query && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-4 text-white/40 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </motion.form>
  );
}

export default SearchBar;
