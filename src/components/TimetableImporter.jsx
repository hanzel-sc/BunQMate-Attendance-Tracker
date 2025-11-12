import React, { useState } from "react";
import * as XLSX from "xlsx";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DEFAULT_SLOTS = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

export default function TimetableImporter({ subjects, setSubjects }) {
  const [timetable, setTimetable] = useState(
    DAYS.reduce((acc, day) => {
      acc[day] = DEFAULT_SLOTS.map(() => "");
      return acc;
    }, {})
  );
  const [timeSlots, setTimeSlots] = useState(DEFAULT_SLOTS);
  const [showModal, setShowModal] = useState(false);

  const updateCell = (day, slotIndex, value) => {
    setTimetable(prev => ({
      ...prev,
      [day]: prev[day].map((v, i) => i === slotIndex ? value : v)
    }));
  };

  // Excel file upload handler
  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        
        // Read first sheet
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        // Parse the Excel data
        parseExcelData(jsonData);
        alert("Timetable successfully imported from Excel!");
      } catch (error) {
        alert("Error reading Excel file. Please check the format.");
        console.error(error);
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = null; // Reset input
  };

  const parseExcelData = (data) => {
    if (data.length < 2) {
      alert("Excel file is empty or invalid format.");
      return;
    }

    // First row should be headers (time slots)
    const headers = data[0].slice(1); // Skip first column (Day column)
    const newTimeSlots = headers.filter(h => h); // Remove empty cells
    
    // Parse rows (days)
    const newTimetable = {};
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const dayName = row[0];
      
      if (dayName && DAYS.includes(dayName)) {
        newTimetable[dayName] = row.slice(1, newTimeSlots.length + 1).map(cell => cell || "");
      }
    }

    // Update state
    if (newTimeSlots.length > 0) {
      setTimeSlots(newTimeSlots);
    }
    
    // Merge with existing timetable structure
    const updatedTimetable = DAYS.reduce((acc, day) => {
      acc[day] = newTimetable[day] || DEFAULT_SLOTS.map(() => "");
      return acc;
    }, {});
    
    setTimetable(updatedTimetable);
  };

  const autoFillSubjects = () => {
    const subjectCount = {};
    Object.values(timetable).forEach(daySlots => {
      daySlots.forEach(subject => {
        if (subject && subject.trim()) {
          subjectCount[subject] = (subjectCount[subject] || 0) + 1;
        }
      });
    });

    const newSubjects = Object.entries(subjectCount).map(([name, count]) => {
      const existing = subjects.find(s => s.name.toLowerCase() === name.toLowerCase());
      return {
        name,
        totalClasses: count * 15,
        attended: existing ? existing.attended : 0,
        missed: existing ? existing.missed : 0,
        minPercentage: existing ? existing.minPercentage : 75
      };
    });

    setSubjects(newSubjects);
    setShowModal(false);
    alert(`Successfully imported ${newSubjects.length} subjects from timetable!`);
  };

  const clearTimetable = () => {
    setTimetable(DAYS.reduce((acc, day) => {
      acc[day] = DEFAULT_SLOTS.map(() => "");
      return acc;
    }, {}));
  };

  const downloadTemplate = () => {
    // Create template data
    const templateData = [
      ["Day", ...timeSlots],
      ...DAYS.map(day => [day, ...timeSlots.map(() => "")])
    ];

    // Create workbook
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Timetable");

    // Download
    XLSX.writeFile(wb, "timetable_template.xlsx");
  };

  return (
    <>
      <button className="add-btn" onClick={() => setShowModal(true)}>
        Import from Timetable
      </button>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="card-title">Import Timetable</h2>
              <p className="card-description">
                Fill in your weekly timetable manually or upload an Excel file
              </p>
            </div>

            {/* Excel Upload Section */}
            <div className="excel-upload-section">
              <div className="upload-controls">
                <label htmlFor="excel-upload" className="upload-label">
                  <input
                    id="excel-upload"
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={handleExcelUpload}
                    style={{ display: "none" }}
                  />
                  <span className="excel-add-btn"><b>Upload Excel File</b></span>
                </label>
                <button className="excel-add-btn" onClick={downloadTemplate}>
                  Download Template
                </button>
              </div>
              <p className="excel-help-text">
                Download the template, fill it with your subjects, and upload it back
              </p>
            </div>

            <div className="divider">OR</div>

            {/* Manual Timetable Grid */}
            <div className="timetable-grid-wrapper">
              <table className="timetable-grid">
                <thead>
                  <tr>
                    <th>Day</th>
                    {timeSlots.map(slot => (
                      <th key={slot}>{slot}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DAYS.map(day => (
                    <tr key={day}>
                      <td className="time-slot">{day}</td>
                      {timeSlots.map((slot, slotIndex) => (
                        <td key={`${day}-${slotIndex}`}>
                          <input
                            type="text"
                            className="timetable-input"
                            value={timetable[day][slotIndex] || ""}
                            onChange={e => updateCell(day, slotIndex, e.target.value)}
                            placeholder="Subject"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="modal-actions">
              <button className="remove-btn" onClick={clearTimetable}>
                Clear All
              </button>
              <button className="add-btn" onClick={autoFillSubjects}>
                Import Subjects
              </button>
              <button className="remove-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
