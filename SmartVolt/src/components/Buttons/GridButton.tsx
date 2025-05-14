import React, { useState } from "react";

interface GridButtonProps {
  firstLine: string;
  secondLine: string | boolean;
  isSelected: boolean;
  onClick: () => void;
}

const GridButton: React.FC<GridButtonProps> = ({ firstLine, secondLine, isSelected, onClick }) => {
  const baseClasses =
    "w-36 h-20 rounded-xl flex flex-col items-center justify-center border-4 text-center cursor-pointer transition-colors duration-200";

  const selectedClasses =
    "bg-blue-primary border-blue-primary text-white hover:bg-blue-primary-hover hover:border-blue-primary-hover";

  const unselectedClasses =
    "bg-white border-neutral-200 text-black hover:bg-gray-100";

  const renderSecondLine = () => {
    if (typeof secondLine === "string") {
      return <span className="text-sm font-medium leading-tight">{secondLine}</span>;
    }

    if (typeof secondLine === "boolean" && !isSelected) {
      return (
        <span
          className={`text-sm font-medium leading-tight ${
            secondLine ? "text-green-primary" : "text-red-600"
          }`}
        >
          {secondLine ? "Available" : "Booked"}
        </span>
      );
    }

    // When selected, render second line as white (default styling)
    return (
      <span className="text-sm font-medium leading-tight text-white">
        {secondLine ? "Available" : "Booked"}
      </span>
    );
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
    >
      <span className="text-xl font-medium leading-tight">{firstLine}</span>
      {renderSecondLine()}
    </div>
  );
};

export default GridButton;
