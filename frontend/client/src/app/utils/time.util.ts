export function formatMinutes(total: number): string {
  if (total < 60) return `${total} min`;

  const hrs = Math.floor(total / 60);
  const mins = total % 60;

  return mins === 0
    ? `${hrs} hr`
    : `${hrs} hr ${mins} min`;
}
