import React from "react";
import { Line, Tooltip, LineChart } from "recharts";

const LineChartIndex = ({ data }) => {
  return (
    <LineChart
      style={{
        width: "100%",
        aspectRatio: 1.618,
        maxWidth: 800,
        margin: "auto",
      }}
      responsive
      data={data}
    >
      <Tooltip />
      <Line type="monotone" dataKey="uv" dot={false} />
      <Line type="monotone" dataKey="pv" dot={false} />
    </LineChart>
  );
};

export default LineChartIndex;
