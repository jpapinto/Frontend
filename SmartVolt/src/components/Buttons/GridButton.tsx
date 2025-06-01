import React from "react";

interface GridButtonProps {
  firstLine: string;
  secondLine: string | boolean;
  isSelected: boolean;
  onClick: () => void;
}

const GridButton: React.FC<GridButtonProps> = ({ firstLine, secondLine, isSelected, onClick }) => {
  const isDisabled = secondLine === false;

  const baseClasses =
    "w-36 h-20 rounded-xl flex flex-col items-center justify-center border-4 text-center cursor-pointer transition-colors duration-200";

  const selectedClasses =
    "bg-blue-primary border-blue-primary text-white hover:bg-blue-primary-hover hover:border-blue-primary-hover";

  const unselectedClasses =
    "bg-white border-neutral-200 text-black hover:bg-gray-100";

  const disabledClasses =
    "bg-white border-neutral-200 text-black opacity-40 cursor-not-allowed";

  const renderSecondLine = () => {
    if (typeof secondLine === "string") {
      return <span className="text-sm font-medium leading-tight">{secondLine}</span>;
    }

    if (!isSelected) {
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

    return (
      <span className="text-sm font-medium leading-tight text-white">
        {secondLine ? "Available" : "Booked"}
      </span>
    );
  };

  const handleClick = () => {
    if (!isDisabled) {
      onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isDisabled && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`${baseClasses} ${isDisabled ? disabledClasses : isSelected ? selectedClasses : unselectedClasses}`}
      data-test-id="grid-button"
    >
      <span className="text-xl font-medium leading-tight">{firstLine}</span>
      {renderSecondLine()}
    </div>
  );
};

export default GridButton;
