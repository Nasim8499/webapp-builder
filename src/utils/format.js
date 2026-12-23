export const formatDateTime = (value) =>
  new Date(value).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

export const formatClock = (value) => new Date(value).toLocaleTimeString(undefined, { hour12: false });

export const formatSize = (megabytes) => (megabytes >= 1024 ? `${(megabytes / 1024).toFixed(2)} GB` : `${Math.round(megabytes)} MB`);
