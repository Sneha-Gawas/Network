import React, { useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

export default function Dashboard() {
  const [path, setPath] = useState([]);
  const [utilizationData, setUtilizationData] = useState({
    labels: [],
    datasets: [],
  });

  const simulate = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/simulate", {
        source: "A",
        target: "E",
        packetSize: 2,
      });

      const updated = res.data.updatedNetwork;

      if (!updated || !updated.links) {
        console.error("Invalid response:", res.data);
        return;
      }

      const labels = updated.links.map(l => `${l.source}-${l.target}`);
      const data = updated.links.map(l =>
        l.capacity === 0 ? 0 : (l.utilization / l.capacity) * 100
      );

      setPath(res.data.path);

      setUtilizationData({
        labels,
        datasets: [
          {
            label: "Link Utilization (%)",
            data,
            backgroundColor: "rgba(63, 81, 181, 0.5)",
            borderColor: "rgba(63, 81, 181, 1)",
            fill: true,
          },
        ],
      });
    } catch (err) {
      console.error("Simulation error:", err.message);
    }
  };

  return (
    <div className="p-4">
      <button onClick={simulate} className="p-2 bg-blue-600 text-white rounded">
        Simulate Traffic
      </button>
      <h2 className="text-lg mt-4">Path: {path.join(" ➜ ")}</h2>
      {utilizationData.labels.length > 0 && (
        <div className="mt-4">
          <Line data={utilizationData} />
        </div>
      )}
    </div>
  );
}
