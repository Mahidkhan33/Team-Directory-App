import React from "react";

interface DropDownProps {
  value: string;
  setValue: (value: string) => void;
}

const Dropdown: React.FC<DropDownProps> = ({ value, setValue }) => {
  return (
    <select
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
    >
      <option value="acs">Sort by Name (A-Z)</option>
      <option value="dsc">Sort by Name (Z-A)</option>
      <option value="role">Sort by Role</option>
    </select>
  );
};

export default Dropdown;
