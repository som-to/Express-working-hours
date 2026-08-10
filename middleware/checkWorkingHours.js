// Custom middleware: only lets requests through Monday-Friday, 9:00-17:00
// (based on the server's local time). Outside that window, every route
// gets a 403 "closed" page instead of its normal content.
function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday ... 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5; // Monday(1) - Friday(5)
  const isOpenHour = hour >= 9 && hour < 17; // 9:00am up to (not including) 5:00pm

  if (isWeekday && isOpenHour) {
    return next();
  }

  res.status(403).render("closed", { now });
}

module.exports = checkWorkingHours;
