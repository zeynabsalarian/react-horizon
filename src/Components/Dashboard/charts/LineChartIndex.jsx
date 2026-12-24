import React from "react";
import { Line, Tooltip, LineChart } from "recharts";

const LineChartIndex = ({ data }) => {
  return (
    <LineChart
      style={{
        width: "100%",
        aspectRatio: 2,
        maxWidth: 200,
        margin: "auto",
      }}
      responsive
      data={data}
    >
      <Tooltip />
      <Line type="monotone" dataKey="dataP" dot={false} />
      <Line type="monotone" dataKey="dataV" dot={false} />
    </LineChart>
  );
};

export default LineChartIndex;
