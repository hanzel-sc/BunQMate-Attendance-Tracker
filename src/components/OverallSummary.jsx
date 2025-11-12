import React from "react";
import { calculateOverallStats } from "../utils/calculations";

export default function OverallSummary({ subjects, overallMin }) {
  const stats = calculateOverallStats(subjects, Number(overallMin));
  
  return (
    <div className="summary-card">
      <div className="summary-item">
        <div className="summary-label">Classes Held</div>
        <div className="summary-highlight">{stats.conductedClasses}</div>
        <div className="summary-description">of {stats.totalClasses} total classes</div>
      </div>
      
      <div className="summary-item">
        <div className="summary-label">Current Attendance</div>
        <div className="summary-highlight">{stats.currentPercentage}%</div>
        <div className="summary-description">{stats.attended} attended, {stats.missed} missed</div>
      </div>
      
      <div className="summary-item">
        <div className="summary-label">Min Required Overall</div>
        <div className="summary-highlight">{stats.minRequired}</div>
        <div className="summary-description">at {overallMin}% overall target</div>
      </div>
      
      <div className="summary-item">
        <div className="summary-label">Safe Bunks</div>
        <div className="summary-highlight">{stats.maxBunkable}</div>
        <div className="summary-description">of {stats.remainingClasses} classes left</div>
      </div>
    </div>
  );
}
