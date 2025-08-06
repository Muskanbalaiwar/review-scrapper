function isDateInRange(dateString, start, end) {
  const reviewDate = new Date(dateString);
  const startDate = new Date(start);
  const endDate = new Date(end);
  return reviewDate >= startDate && reviewDate <= endDate;
}

module.exports = { isDateInRange };
