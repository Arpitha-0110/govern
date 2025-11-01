import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import DataCard from "./components/DataCard";
import { districtData } from "./data";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./styles.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [userDistrict, setUserDistrict] = useState("");

  // 🧭 Auto-detect district (demo)
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          console.log("Detected location:", pos.coords.latitude, pos.coords.longitude);
          // In real project — use reverse geocoding
          setUserDistrict("Pune"); // example district
        },
        () => console.log("Location access denied")
      );
    }
  }, []);

  const handleSelect = (e) => setSelectedDistrict(e.target.value);

  // 📊 Chart Data
  const chartData = {
    labels: Object.keys(districtData),
    datasets: [
      {
        label: "Workers (in Lakhs)",
        data: Object.values(districtData).map((d) => d.workers),
        backgroundColor: "rgba(99, 102, 241, 0.8)",
      },
      {
        label: "Wages Paid (in Cr)",
        data: Object.values(districtData).map((d) => d.wagesPaid),
        backgroundColor: "rgba(34, 197, 94, 0.8)",
      },
      {
        label: "Avg Work Days",
        data: Object.values(districtData).map((d) => d.avgWorkDays),
        backgroundColor: "rgba(251, 191, 36, 0.8)",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      title: {
        display: true,
        text: "📈 District-wise MGNREGA Performance (2025)",
        font: { size: 18 },
      },
    },
  };

  return (
    <div>
      <Navbar />
      <div className="main-container">
        <h2 className="heading">MGNREGA Dashboard</h2>
        <p className="sub-heading">मनरेगा जिला प्रदर्शन डैशबोर्ड</p>

        <p className="detected">
          {userDistrict
            ? `📍 Auto-detected District: ${userDistrict}`
            : "Detecting your location..."}
        </p>

        <select onChange={handleSelect} value={selectedDistrict} className="dropdown">
          <option value="">-- Select District --</option>
          {Object.keys(districtData).map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>

        {/* Bar Chart */}
        <div className="chart-container">
          <Bar data={chartData} options={chartOptions} />
        </div>

        {/* Info Card */}
        <DataCard data={districtData[selectedDistrict || userDistrict]} />
      </div>
    </div>
  );
}

export default App;
