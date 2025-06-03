import React from 'react';

interface NavItemProps {
  label?: string;
  icon?: React.ReactNode;
  activeColor?: string;
  inactiveColor?: string;
  active?: boolean;
  onClick?: () => void;
}

const NavButton: React.FC<NavItemProps> = ({
  label,
  icon,
  activeColor,
  inactiveColor,
  active = false,
  onClick
}) => {
  const baseStyles = "flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200";
  const color = active
    ? activeColor || "bg-blue-primary text-white hover:bg-blue-primary-hover focus:outline-none focus:ring-0"
    : inactiveColor || "bg-blue-darker text-white hover:bg-blue-primary-hover focus:outline-none focus:ring-0";

  return (
    <button
      type="button"
      className={`${baseStyles} ${color} cursor-pointer`}
      onClick={onClick}
    >
      {icon}
      {label && <div className="ml-3">{label}</div>}
    </button>
  );
};

export default NavButton;
