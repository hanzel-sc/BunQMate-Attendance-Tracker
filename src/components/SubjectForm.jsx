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
    const newErrors = { ...validationErrors };
    delete newErrors[idx];
    setValidationErrors(newErrors);
  };

  const showError = (idx, field, message) => {
    setValidationErrors(prev => ({
      ...prev,
      [idx]: {
        ...(prev[idx] || {}),
        [field]: message
      }
    }));

    // Auto-clear error after 3 seconds
    setTimeout(() => {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        if (newErrors[idx]) {
          delete newErrors[idx][field];
          if (Object.keys(newErrors[idx]).length === 0) {
            delete newErrors[idx];
          }
        }
        return newErrors;
      });
    }, 3000);
  };

  const updateField = (idx, field, value) => {
    const subject = subjects[idx];
    
    // Block invalid input completely - don't update state
    if (value !== "") {
      const numValue = Number(value);

      // Block negative values
      if (numValue < 0) {
        showError(idx, field, "Negative values not allowed");
        return; // Don't update state
      }

      // Block decimal values
      if (!Number.isInteger(numValue)) {
        showError(idx, field, "Only whole numbers allowed");
        return; // Don't update state
      }

      // Validate against total classes
      if (field === 'attended' || field === 'missed') {
        const total = Number(subject.totalClasses) || 0;
        
        if (total > 0 && numValue > total) {
          showError(idx, field, `Cannot exceed ${total} total classes`);
          return; // Don't update state
        }

        // Check attended + missed
        const otherField = field === 'attended' ? 'missed' : 'attended';
        const otherValue = Number(subject[otherField]) || 0;
        
        if (total > 0 && (numValue + otherValue) > total) {
          showError(idx, field, `Attended + Missed cannot exceed ${total}`);
          return; // Don't update state
        }
      }

      // Validate percentage fields
      if (field === 'minPercentage') {
        if (numValue < 1 || numValue > 100) {
          showError(idx, field, "Must be between 1-100");
          return; // Don't update state
        }
      }
    }

    // Only update if validation passed
    const updated = subjects.map((sub, i) =>
      i === idx ? { ...sub, [field]: value } : sub
    );
    setSubjects(updated);
  };

  const handleKeyDown = (e) => {
    // Prevent minus, plus, e, E, and decimal point
    if (['-', '+', 'e', 'E', '.'].includes(e.key)) {
      e.preventDefault();
    }
  };

  const handlePaste = (e) => {
    // Prevent pasting negative or decimal values
    const pastedText = e.clipboardData.getData('text');
    if (pastedText.includes('-') || pastedText.includes('.') || pastedText.includes('e') || pastedText.includes('E')) {
      e.preventDefault();
    }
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
            step="1"
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            onChange={e => {
              const val = e.target.value;
              if (val === '') {
                setOverallMin(val);
                return;
              }
              const num = Number(val);
              if (num >= 1 && num <= 100 && Number.isInteger(num)) {
                setOverallMin(val);
              }
            }}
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
        <div key={idx}>
          <div className="subject-form">
            <label>
              Subject Name
              <input
                type="text"
                value={subject.name}
                onChange={e => updateField(idx, "name", e.target.value)}
                //placeholder="e.g., Mathematics"
                required
              />
            </label>
            
            <label>
              Total Classes (Semester)
              <input
                type="number"
                min="0"
                step="1"
                value={subject.totalClasses}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
                onChange={e => updateField(idx, "totalClasses", e.target.value)}
                //placeholder="e.g., 60"
                required
              />
            </label>
            
            <label>
              Attended
              <input
                type="number"
                min="0"
                step="1"
                value={subject.attended}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
                onChange={e => updateField(idx, "attended", e.target.value)}
                //placeholder="e.g., 40"
                required
              />
            </label>
            
            <label>
              Missed
              <input
                type="number"
                min="0"
                step="1"
                defaultValue={0}
                value={subject.missed}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
                onChange={e => updateField(idx, "missed", e.target.value)}
                placeholder="e.g., 5"
                required
              />
            </label>
            
            <label>
              Min %
              <input
                type="number"
                min="1"
                max="100"
                step="1"
                value={subject.minPercentage}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
                onChange={e => updateField(idx, "minPercentage", e.target.value)}
              />
            </label>
            
            <button type="button" className="remove-btn" onClick={() => removeSubject(idx)}>
              Remove
            </button>
          </div>
          
          {/* Error Messages - Toast Style */}
          {validationErrors[idx] && Object.entries(validationErrors[idx]).map(([field, message]) => (
            <div 
              key={field}
              style={{
                padding: '0.75rem 1rem',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '2px solid #ef4444',
                borderRadius: '8px',
                marginBottom: '0.5rem',
                fontSize: '0.875rem',
                color: '#ef4444',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                animation: 'slideIn 0.3s ease-out'
              }}
            >
              {/*<span style={{ fontSize: '1.2rem' }}>⚠️</span>*/}
              <span>{message}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
