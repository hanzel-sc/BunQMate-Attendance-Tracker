import React from "react";
import { calculateSubjectStats } from "../utils/calculations";

export default function SubjectTable({ subjects }) {
  return (
    <div className="table-wrap">
      <table className="subject-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Total Classes</th>
            <th>Classes Held</th>
            <th>Attended</th>
            <th>Missed</th>
            <th>Current %</th>
            <th>Min Required</th>
            <th>Classes Left</th>
            <th>Max Bunkable</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s, idx) => {
            if (!s.name) return null;
            const stats = calculateSubjectStats({
              totalClasses: Number(s.totalClasses),
              attended: Number(s.attended),
              missed: Number(s.missed),
              minPercentage: Number(s.minPercentage)
            });
            return (
              <tr key={idx}>
                <td>{s.name}</td>
                <td>{s.totalClasses}</td>
                <td>{stats.conductedClasses}</td>
                <td>{s.attended}</td>
                <td>{s.missed}</td>
                <td>{stats.currentPercentage}%</td>
                <td>{stats.minRequired}</td>
                <td>{stats.remainingClasses}</td>
                <td>{stats.maxBunkable}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
