import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "danger";
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = "",
  variant = "primary",
}) => {
  const baseStyles =
    "px-4 py-2 rounded-xl font-medium transition transform hover:scale-105";

  const variants = {
    primary: "bg-cyan-600 text-white hover:bg-cyan-700 shadow-md",
    secondary:
      "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-md",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
