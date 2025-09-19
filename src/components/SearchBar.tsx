import React from "react";

interface SearchBarProps {
  value: string;
  setValue: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, setValue }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-full px-4 py-2 rounded-xl bg-white/70 text-gray-800 border border-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm backdrop-blur-md"
      placeholder="🔍 Search users..."
    />
  );
};

export default SearchBar;
