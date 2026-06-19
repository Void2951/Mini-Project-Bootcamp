// Converts "HH:MM" string into absolute minutes from midnight
export const timeToMinutes = (timeStr) => {
  const [hrs, mins] = timeStr.split(':').map(Number);
  return hrs * 60 + mins;
};

// Collision Engine: Checks if two time slots overlap on matching days
export const checkCollision = (courseA, courseB) => {
  const sharedDays = courseA.days.filter(d => courseB.days.includes(d));
  if (sharedDays.length === 0) return false;

  const startA = timeToMinutes(courseA.start);
  const endA = timeToMinutes(courseA.end);
  const startB = timeToMinutes(courseB.start);
  const endB = timeToMinutes(courseB.end);

  return startA < endB && startB < endA;
};