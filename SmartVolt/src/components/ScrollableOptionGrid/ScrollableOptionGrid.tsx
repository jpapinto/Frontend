import React from "react";

interface ScrollableOptionGridProps {
  gridTitle: string;
  children: React.ReactNode[];
  numberOfLinesToDisplay: number;
}

const ScrollableOptionGrid: React.FC<ScrollableOptionGridProps> = ({
  gridTitle,
  children,
  numberOfLinesToDisplay,
}) => {
  const visibleHeightClass = `max-h-[${numberOfLinesToDisplay * 5.5}rem]`; // Approx 5.5rem per button height + gap

  return (
    <div className="flex flex-col items-start space-y-2">
      <h2 className="text-2xl font-bold">{gridTitle}</h2>
      <div
        className={`grid grid-cols-3 gap-4 overflow-y-auto pr-2 ${visibleHeightClass}`}
        style={{ maxHeight: `${numberOfLinesToDisplay * 5.5}rem` }} // Ensure custom height applies if Tailwind fails to parse
      >
        {children}
      </div>
    </div>
  );
};

export default ScrollableOptionGrid;
