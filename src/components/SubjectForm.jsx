import React from "react";
import TimetableImporter from "./TimetableImporter";

const defaultSubject = { name: "", totalClasses: "", attended: "", missed: "", minPercentage: "75" };

export default function SubjectForm({ subjects, setSubjects, overallMin, setOverallMin }) {
  const addSubject = () => setSubjects([...subjects, { ...defaultSubject }]);
  const removeSubject = (idx) => setSubjects(subjects.filter((_, i) => i !== idx));
  const updateField = (idx, field, value) => {
    const updated = subjects.map((sub, i) =>
      i === idx ? { ...sub, [field]: value } : sub
    );
    setSubjects(updated);
  };

  return (
    <div>
      {/* Overall Min Percentage Input */}
      <div className="subject-form" style={{ marginBottom: "1rem" }}>
        <label>
          Overall Minimum %
          <input
            type="number"
            value={overallMin}
            min="1"
            max="100"
            onChange={e => setOverallMin(e.target.value)}
          />
        </label>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-end", flexWrap: "wrap" }}>
          <button type="button" className="add-btn" onClick={addSubject}>
            Add Subject
          </button>
          <TimetableImporter subjects={subjects} setSubjects={setSubjects} />
        </div>
      </div>

      {/* Subject Input Forms */}
      {subjects.map((subject, idx) => (
        <div className="subject-form" key={idx}>
          <label>
            Subject Name
            <input
              type="text"
              value={subject.name}
              onChange={e => updateField(idx, "name", e.target.value)}
              required
            />
          </label>
          <label>
            Total Classes
            <input
              type="number"
              min="0"
              value={subject.totalClasses}
              onChange={e => updateField(idx, "totalClasses", e.target.value)}
              required
            />
          </label>
          <label>
            Attended
            <input
              type="number"
              min="0"
              value={subject.attended}
              onChange={e => updateField(idx, "attended", e.target.value)}
              required
            />
          </label>
          <label>
            Missed
            <input
              type="number"
              min="0"
              value={subject.missed}
              onChange={e => updateField(idx, "missed", e.target.value)}
              required
            />
          </label>
          <label>
            Min %
            <input
              type="number"
              min="1"
              max="100"
              value={subject.minPercentage}
              onChange={e => updateField(idx, "minPercentage", e.target.value)}
            />
          </label>
          <button type="button" className="remove-btn" onClick={() => removeSubject(idx)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
