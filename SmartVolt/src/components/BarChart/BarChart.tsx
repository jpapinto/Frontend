import React from "react";

interface BarChartProps {
  title: string;
  description: string;
  data: number[]; // length 12, one per month
  maxValue: number;
  unit?: string;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const BarChart: React.FC<BarChartProps> = ({ title, description, data, maxValue, unit = "" }) => {
  return (
    <div className="mb-10">
      {/* Title */}
      <div className="flex items-center space-x-2 mb-1">
        <span className="text-xl">📊</span>
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-4">{description}</p>

      {/* Chart */}
      <div className="flex items-end space-x-2 h-48">
        {data.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;

          return (
            <div key={index} className="flex flex-col items-center justify-end w-6 h-full">
              {/* Label for January */}
              {index === 0 && (
                <div className="text-xs text-gray-500 mb-1">
                  {value}
                  {unit}
                </div>
              )}

              {/* Bar */}
              <div
                className="w-full bg-blue-primary rounded-md transition-all duration-300"
                style={{ height: `${heightPercent}%` }}
                title={`${value}${unit}`}
              />

              {/* X-axis label */}
              <span className="text-xs mt-1">{MONTHS[index]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BarChart;
