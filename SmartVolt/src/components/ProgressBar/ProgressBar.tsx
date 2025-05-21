import React, { useEffect, useState } from 'react';

interface ProgressBarProps {
  elapsedTimeInSeconds: number;
  totalDurationInSeconds: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ elapsedTimeInSeconds, totalDurationInSeconds }) => {
  const [width, setWidth] = useState(0);
  const percentage = Math.min((elapsedTimeInSeconds / totalDurationInSeconds) * 100, 100); // clamp to 100%
  
  useEffect(() => {
    // Animate width after mount
    const timeout = setTimeout(() => setWidth(percentage), 100);
    return () => clearTimeout(timeout);
  }, [percentage]);

  return (
    <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden mt-2">
      <div
        className="h-full bg-blue-700 rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

export default ProgressBar;
