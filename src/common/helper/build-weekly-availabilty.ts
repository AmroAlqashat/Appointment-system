export function buildWeeklyAvailability(
  businessId: string,
  openingTime: string,
  closingTime: string,
) {
  return Array.from({ length: 7 }, (_, dayOfWeek) => ({
    businessId,
    dayOfWeek,
    startTime: openingTime,
    endTime: closingTime,
  }));
}
