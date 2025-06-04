import React from "react";

interface BarChartProps {
  title: string;
  description: string;
  data: number[]; // length 12, one per month
  maxValue: number;
  unit?: string;
  "data-testid"?: string;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const BarChart: React.FC<BarChartProps> = ({ title, description, data, maxValue, unit = "", ...rest }) => {
  return (
    <div className="mb-16" {...rest}>
      {/* Title */}
      <div className="flex items-center space-x-3 mb-2">
        <span className="text-3xl">📊</span>
        <h2 className="text-4xl font-bold">{title}</h2>
      </div>

      {/* Description */}
      <p className="text-xl text-gray-600 mb-6" data-testid="chart-description-text">{description}</p>

      {/* Chart */}
      <div className="flex items-end space-x-4 h-72" data-testid="chart-visual-container">
        {data.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;

          return (
            <div key={index} className="flex flex-col items-center justify-end w-8 h-full">
              {/* Label for January */}
              {index === 0 && (
                <div className="text-sm text-gray-500 mb-2">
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
              <span className="text-sm mt-2">{MONTHS[index]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BarChart;
