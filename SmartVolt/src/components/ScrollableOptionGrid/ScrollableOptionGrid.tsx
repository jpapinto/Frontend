import React, { useEffect, useRef, useState } from "react";
import { GridButton } from "..";

interface GridButtonData {
  firstLine: string;
  secondLine: string | boolean;
}

interface ScrollableOptionGridProps {
  gridTitle: string;
  buttons: GridButtonData[];
  numberOfLinesToDisplay: number;
  selectedIndex: number | null;
  setSelectedIndex: (index: number | null) => void;
}

const ScrollableOptionGrid: React.FC<ScrollableOptionGridProps> = ({
  gridTitle,
  buttons,
  numberOfLinesToDisplay,
  selectedIndex,
  setSelectedIndex,
}) => {
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const [buttonHeight, setButtonHeight] = useState<number>(0);

  useEffect(() => {
    if (buttonRef.current) {
      const { height } = buttonRef.current.getBoundingClientRect();
      setButtonHeight(height);
    }
  }, [buttons.length]);

  const totalHeight = buttonHeight * numberOfLinesToDisplay + 48;

  return (
    <div className="flex flex-col items-center space-y-2">
      <h2 className="text-2xl font-bold text-center" data-testid={`gridTitle-${gridTitle}`}>{gridTitle}</h2>
      <div
        className="grid grid-cols-3 gap-4 overflow-y-scroll pr-4 pb-4 mt-2"
        style={{ maxHeight: totalHeight ? `${totalHeight}px` : "auto" }}
      >
        {buttons.map((buttonData, index) => (
          <div key={index} ref={index === 0 ? buttonRef : null}>
            <GridButton
              firstLine={buttonData.firstLine}
              secondLine={buttonData.secondLine}
              isSelected={selectedIndex === index}
              onClick={() => setSelectedIndex(selectedIndex === index ? null : index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollableOptionGrid;
