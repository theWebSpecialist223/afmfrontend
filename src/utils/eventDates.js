export const parseEventDate = (value) => {
  if (typeof value !== "string" && !(value instanceof Date)) return null;

  if (typeof value === "string") {
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    if (dateMatch) {
      const year = Number(dateMatch[1]);
      const month = Number(dateMatch[2]);
      const day = Number(dateMatch[3]);
      const parsedDate = new Date(year, month - 1, day);
      if (
        parsedDate.getFullYear() !== year ||
        parsedDate.getMonth() !== month - 1 ||
        parsedDate.getDate() !== day
      ) {
        return null;
      }
      return parsedDate;
    }
  }

  const parsedDate = value instanceof Date ? new Date(value) : new Date(value);
  if (Number.isNaN(parsedDate.getTime())) return null;
  return new Date(parsedDate.getFullYear(), parsedDate.getMonth(), parsedDate.getDate());
};

export const formatEventDate = (value, options = {}) => {
  const date = parseEventDate(value);
  if (!date) return typeof value === "string" && value.trim() ? value : "Date to be announced";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...options,
  }).format(date);
};
