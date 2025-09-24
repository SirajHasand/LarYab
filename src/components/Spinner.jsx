import React from "react";

function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-gray-600">
      {/* Spinning circle */}
      <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
      
      {/* Loading text */}
      <p className="mt-4 text-sm font-medium">Loading...</p>
    </div>
  );
}

export default Spinner;
