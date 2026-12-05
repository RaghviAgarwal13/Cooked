export function getHoursLeft(date) {
  if (!date) return null
  return (new Date(date) - Date.now()) / 36e5 // ms to hours
}