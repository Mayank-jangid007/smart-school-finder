// Simple rule-based matching. No AI, no backend — just clear scoring.
export function matchSchools(schools, answers) {
  return schools
    .map((school) => {
      let score = 0;
      const reasons = [];

      // Class match is the most important thing for a parent.
      if (school.classes.includes(answers.classGroup)) {
        score += 30;
        reasons.push(`${answers.classGroup} classes available`);
      }

      // Board match.
      if (school.board === answers.board) {
        score += 30;
        reasons.push(`${school.board} board`);
      }

      // Full points inside budget, half points if slightly above it.
      if (school.fee <= answers.budget) {
        score += 25;
        reasons.push('Within your budget');
      } else if (school.fee <= answers.budget * 1.2) {
        score += 10;
        reasons.push('Slightly above budget');
      }

      // Same area means an easier daily commute.
      if (school.area === answers.area) {
        score += 15;
        reasons.push(`In ${school.area}`);
      }

      return { ...school, score, reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
