import React from "react";
import "../styles.css";

const DataCard = ({ data }) => {
  if (!data)
    return (
      <p className="no-data">Please select a district to view detailed data.</p>
    );

  return (
    <div className="data-card">
      <h2>{data.name}</h2>
      <div className="card-info">
        <p>👷 Workers: {data.workers} Lakh</p>
        <p>💰 Wages Paid: ₹{data.wagesPaid} Cr</p>
        <p>📅 Avg Work Days: {data.avgWorkDays}</p>
        <p>🏗️ Ongoing Projects: {data.projects}</p>
      </div>
    </div>
  );
};

export default DataCard;
