export function calculateSubjectStats({ totalClasses, attended, missed, minPercentage }) {
  const actualAttended = attended || 0;
  const actualMissed = missed || 0;
  const conductedClasses = actualAttended + actualMissed;
  const remainingClasses = Math.max(totalClasses - conductedClasses, 0);
  
  const minRequired = Math.ceil(totalClasses * (minPercentage / 100));
  const mustAttend = Math.max(minRequired - actualAttended, 0);
  const maxBunkable = Math.max(remainingClasses - mustAttend, 0);
  
  const currentPercentage = conductedClasses > 0 
    ? ((actualAttended / conductedClasses) * 100).toFixed(2)
    : 0;
  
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
  const totalClasses = subjects.reduce((sum, s) => sum + Number(s.totalClasses || 0), 0);
  const attended = subjects.reduce((sum, s) => sum + Number(s.attended || 0), 0);
  const missed = subjects.reduce((sum, s) => sum + Number(s.missed || 0), 0);
  const conductedClasses = attended + missed;
  const remainingClasses = Math.max(totalClasses - conductedClasses, 0);
  
  const minRequired = Math.ceil(totalClasses * (overallMin / 100));
  const mustAttend = Math.max(minRequired - attended, 0);
  const maxBunkable = Math.max(remainingClasses - mustAttend, 0);
  
  const currentPercentage = conductedClasses > 0 
    ? ((attended / conductedClasses) * 100).toFixed(2)
    : 0;
  
  return { 
    totalClasses, 
    attended, 
    missed,
    conductedClasses,
    remainingClasses,
    minRequired, 
    mustAttend, 
    maxBunkable,
    currentPercentage 
  };
}
