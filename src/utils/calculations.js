export function calculateSubjectStats({ totalClasses, attended, missed, minPercentage }) {
  // Ensure all values are non-negative and valid
  const actualAttended = Math.max(0, Number(attended) || 0);
  const actualMissed = Math.max(0, Number(missed) || 0);
  const totalPlanned = Math.max(0, Number(totalClasses) || 0);
  const minPerc = Math.max(0, Math.min(100, Number(minPercentage) || 75));
  
  // Classes conducted so far (cannot exceed total)
  const conductedClasses = Math.min(actualAttended + actualMissed, totalPlanned);
  const remainingClasses = Math.max(0, totalPlanned - conductedClasses);
  
  // Current attendance percentage
  const currentPercentage = conductedClasses > 0 
    ? ((actualAttended / conductedClasses) * 100).toFixed(2)
    : 0;
  
  // Minimum required to meet target at end of semester
  const minRequired = Math.ceil(totalPlanned * (minPerc / 100));
  const mustAttend = Math.max(0, minRequired - actualAttended);
  
  // Maximum classes that can be bunked (cannot be negative)
  const maxBunkable = Math.max(0, remainingClasses - mustAttend);
  
  return { 
    minRequired, 
    conductedClasses,
    remainingClasses,
    mustAttend, 
    maxBunkable,
    currentPercentage 
  };
}

export function calculateOverallStats(subjects, overallMin) {
  // Aggregate with safety checks
  const totalClasses = subjects.reduce((sum, s) => sum + Math.max(0, Number(s.totalClasses) || 0), 0);
  const attended = subjects.reduce((sum, s) => sum + Math.max(0, Number(s.attended) || 0), 0);
  const missed = subjects.reduce((sum, s) => sum + Math.max(0, Number(s.missed) || 0), 0);
  
  const conductedClasses = Math.min(attended + missed, totalClasses);
  const remainingClasses = Math.max(0, totalClasses - conductedClasses);
  
  // Current overall percentage
  const currentPercentage = conductedClasses > 0 
    ? ((attended / conductedClasses) * 100).toFixed(2)
    : 0;
  
  // Overall minimum required (using overallMin parameter, e.g., 85%)
  const minRequired = Math.ceil(totalClasses * (Math.max(0, Math.min(100, overallMin)) / 100));
  const mustAttend = Math.max(0, minRequired - attended);
  
  // Overall max bunkable considering the stricter overall requirement
  const maxBunkable = Math.max(0, remainingClasses - mustAttend);
  
  // Advanced calculation: Check if subject-wise bunking would violate overall minimum
  const subjectWiseBunkable = subjects.reduce((sum, s) => {
    const stats = calculateSubjectStats({
      totalClasses: Number(s.totalClasses),
      attended: Number(s.attended),
      missed: Number(s.missed),
      minPercentage: Number(s.minPercentage)
    });
    return sum + stats.maxBunkable;
  }, 0);
  
  // The actual safe bunkable is the minimum of overall and subject-wise
  const safeBunkable = Math.max(0, Math.min(maxBunkable, subjectWiseBunkable));
  
  return { 
    totalClasses, 
    attended, 
    missed,
    conductedClasses,
    remainingClasses,
    minRequired, 
    mustAttend, 
    maxBunkable: safeBunkable,
    currentPercentage 
  };
}
