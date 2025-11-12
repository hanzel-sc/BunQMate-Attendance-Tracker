export function calculateSubjectStats({ totalClasses, attended, missed, minPercentage }) {
  const actualAttended = Number(attended) || 0;
  const actualMissed = Number(missed) || 0;
  const totalPlanned = Number(totalClasses) || 0;
  
  // Classes conducted so far
  const conductedClasses = actualAttended + actualMissed;
  const remainingClasses = Math.max(totalPlanned - conductedClasses, 0);
  
  // Current attendance percentage
  const currentPercentage = conductedClasses > 0 
    ? ((actualAttended / conductedClasses) * 100).toFixed(2)
    : 0;
  
  // Minimum required to meet target at end of semester
  const minRequired = Math.ceil(totalPlanned * (minPercentage / 100));
  const mustAttend = Math.max(minRequired - actualAttended, 0);
  
  // Maximum classes that can be bunked
  const maxBunkable = Math.max(remainingClasses - mustAttend, 0);
  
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
  const totalClasses = subjects.reduce((sum, s) => sum + (Number(s.totalClasses) || 0), 0);
  const attended = subjects.reduce((sum, s) => sum + (Number(s.attended) || 0), 0);
  const missed = subjects.reduce((sum, s) => sum + (Number(s.missed) || 0), 0);
  
  const conductedClasses = attended + missed;
  const remainingClasses = Math.max(totalClasses - conductedClasses, 0);
  
  // Current overall percentage
  const currentPercentage = conductedClasses > 0 
    ? ((attended / conductedClasses) * 100).toFixed(2)
    : 0;
  
  // Overall minimum required (using overallMin parameter, e.g., 85%)
  const minRequired = Math.ceil(totalClasses * (overallMin / 100));
  const mustAttend = Math.max(minRequired - attended, 0);
  
  // Overall max bunkable considering the stricter overall requirement
  const maxBunkable = Math.max(remainingClasses - mustAttend, 0);
  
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
  const safeBunkable = Math.min(maxBunkable, subjectWiseBunkable);
  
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
