import React, { useState } from "react";
import TimetableImporter from "./TimetableImporter";

const defaultSubject = {
  name: "",
  totalClasses: "",
  attended: "",
  missed: "",
  minPercentage: "75"
};

export default function SubjectForm({ subjects, setSubjects, overallMin, setOverallMin }) {
  const [validationErrors, setValidationErrors] = useState({});

  const addSubject = () => setSubjects([...subjects, { ...defaultSubject }]);

  const removeSubject = (idx) => {
    setSubjects(subjects.filter((_, i) => i !== idx));
    setValidationErrors(prev => {
      const copy = { ...prev };
      delete copy[idx];
      return copy;
    });
  };

  const showError = (idx, field, message) => {
    setValidationErrors(prev => ({
      ...prev,
      [idx]: {
        ...(prev[idx] || {}),
        [field]: message
      }
    }));

    setTimeout(() => {
      setValidationErrors(prev => {
        const copy = { ...prev };
        if (copy[idx]) {
          delete copy[idx][field];
          if (!Object.keys(copy[idx]).length) delete copy[idx];
        }
        return copy;
      });
    }, 3000);
  };

  // -----------------------------
  // MAIN VALIDATOR
  // -----------------------------
  const updateField = (idx, field, rawValue) => {
    const subject = subjects[idx];

    // ---- Subject Name ----
    if (field === "name") {
      const updated = subjects.map((s, i) =>
        i === idx ? { ...s, name: rawValue } : s
      );
      setSubjects(updated);
      return;
    }

    // ---- Clearing ----
    if (rawValue === "") {
      const updated = subjects.map((s, i) =>
        i === idx ? { ...s, [field]: "" } : s
      );
      setSubjects(updated);
      return;
    }

    // ---- Strict integer only ----
    if (!/^\d+$/.test(rawValue)) {
      showError(idx, field, "Only whole numbers allowed");
      return;
    }

    const value = Number(rawValue);
    const total = Number(subject.totalClasses) || 0;
    const attended = Number(subject.attended) || 0;
    const missed = Number(subject.missed) || 0;

    // ---- Field Rules ----
    if (field === "totalClasses") {
      if (value < attended || value < missed) {
        showError(idx, field, "Total cannot be less than attended or missed");
        return;
      }
    }

    if (field === "attended") {
      if (total > 0 && value > total) {
        showError(idx, field, `Cannot exceed ${total}`);
        return;
      }
      if (total > 0 && value + missed > total) {
        showError(idx, field, "Attended + Missed cannot exceed Total");
        return;
      }
    }

    if (field === "missed") {
      if (total > 0 && value > total) {
        showError(idx, field, `Cannot exceed ${total}`);
        return;
      }
      if (total > 0 && value + attended > total) {
        showError(idx, field, "Attended + Missed cannot exceed Total");
        return;
      }
    }

    if (field === "minPercentage") {
      if (value < 1 || value > 100) {
        showError(idx, field, "Must be between 1 and 100");
        return;
      }
    }

    const updated = subjects.map((s, i) =>
      i === idx ? { ...s, [field]: rawValue } : s
    );
    setSubjects(updated);
  };

  // Overall Min %
  const updateOverallMin = (val) => {
    if (val === "") {
      setOverallMin("");
      return;
    }

    if (!/^\d+$/.test(val)) {
      return;
    }

    const num = Number(val);
    if (num >= 1 && num <= 100) {
      setOverallMin(val);
    }
  };

  // -----------------------------
  // RENDER
  // -----------------------------
  return (
    <div>

      <div className="subject-form" style={{ marginBottom: "1rem" }}>
        <label>
          Overall Minimum %
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={overallMin}
            onChange={e => updateOverallMin(e.target.value)}
          />
        </label>

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-end", flexWrap: "wrap" }}>
          <button type="button" className="add-btn" onClick={addSubject}>Add Subject</button>
          <TimetableImporter subjects={subjects} setSubjects={setSubjects} />
        </div>
      </div>

      {subjects.map((subject, idx) => (
        <div key={idx}>

          <div className="subject-form">

            <label>
              Subject Name
              <input
                type="text"
                value={subject.name}
                onChange={e => updateField(idx, "name", e.target.value)}
              />
            </label>

            <label>
              Total Classes
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={subject.totalClasses}
                onChange={e => updateField(idx, "totalClasses", e.target.value)}
              />
            </label>

            <label>
              Attended
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={subject.attended}
                onChange={e => updateField(idx, "attended", e.target.value)}
              />
            </label>

            <label>
              Missed
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={subject.missed}
                onChange={e => updateField(idx, "missed", e.target.value)}
              />
            </label>

            <label>
              Min %
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={subject.minPercentage}
                onChange={e => updateField(idx, "minPercentage", e.target.value)}
              />
            </label>

            <button type="button" className="remove-btn" onClick={() => removeSubject(idx)}>
              Remove
            </button>
          </div>

          {validationErrors[idx] && Object.values(validationErrors[idx]).map((msg, i) => (
            <div key={i} style={{
              padding: "0.75rem",
              marginBottom: "0.5rem",
              background: "rgba(239,68,68,0.15)",
              border: "2px solid #ef4444",
              borderRadius: "8px",
              color: "#ef4444",
              fontWeight: 600
            }}>
              {msg}
            </div>
          ))}

        </div>
      ))}
    </div>
  );
}
