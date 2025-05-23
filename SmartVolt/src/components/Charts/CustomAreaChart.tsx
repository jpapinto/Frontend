import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface CustomAreaChartProps {
  data: any[];
  dataKey: string;
  strokeColor?: string;
  gradientId?: string;
  gradientStopColor?: string;
}

const CustomAreaChart: React.FC<CustomAreaChartProps> = ({
  data,
  dataKey,
  strokeColor = "#3e65aa",
  gradientId = "colorUv",
  gradientStopColor = "#8884d8",
}) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={gradientStopColor} stopOpacity={0.8} />
            <stop offset="95%" stopColor={gradientStopColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="name" />
        <YAxis width={45} />
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={strokeColor}
          fillOpacity={1}
          fill={`url(#${gradientId})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default CustomAreaChart;
