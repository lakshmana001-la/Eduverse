// src/components/Loader.jsx
// Reusable loading spinner component

import { ThreeDots } from "react-loader-spinner";

function Loader({ size = "md", message = "Loading..." }) {
  // Conditional rendering with ternary for size
  const height = size === "sm" ? 40 : size === "lg" ? 80 : 60;

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <ThreeDots
        height={height}
        width={height * 2}
        color="#3b82f6"
        ariaLabel="loading"
        visible={true}
      />
      {/* Conditional rendering with logical AND */}
      {message && (
        <p className="text-white/50 text-sm animate-pulse">{message}</p>
      )}
    </div>
  );
}

export default Loader;
