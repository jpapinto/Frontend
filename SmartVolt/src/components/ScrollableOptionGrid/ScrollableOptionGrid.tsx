import React, { useEffect, useRef, useState } from "react";
import { GridButton }  from "../../components";

interface GridButtonData {
  firstLine: string;
  secondLine: string | boolean;
}

interface ScrollableOptionGridProps {
  gridTitle: string;
  buttons: GridButtonData[];
  numberOfLinesToDisplay: number;
}

const ScrollableOptionGrid: React.FC<ScrollableOptionGridProps> = ({
  gridTitle,
  buttons,
  numberOfLinesToDisplay,
}) => {
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const [buttonHeight, setButtonHeight] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (buttonRef.current) {
      const { height } = buttonRef.current.getBoundingClientRect();
      setButtonHeight(height);
    }
  }, [buttons.length]);

  const totalHeight = buttonHeight * numberOfLinesToDisplay + 48; // +32 for spacing/padding

  console.log("Button Height:", buttonHeight);

  return (
    <div className="flex flex-col items-center space-y-2">
      <h2 className="text-2xl font-bold text-center">{gridTitle}</h2>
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
