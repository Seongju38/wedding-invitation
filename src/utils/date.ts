export function parseWeddingDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
}

export function getDateLabel(value: string, time: string) {
  return (
    parseWeddingDate(value).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long",
    }) +
    " " +
    time
  );
}

export function getDday(value: string) {
  const today = new Date();
  const target = parseWeddingDate(value);

  const todayUtc = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const targetUtc = Date.UTC(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );

  return Math.round((targetUtc - todayUtc) / 86400000);
}

export function formatDday(value: string) {
  const dday = getDday(value);

  if (dday === 0) return "D-DAY";

  return dday > 0 ? `D-${dday}` : `D+${Math.abs(dday)}`;
}
