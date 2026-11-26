/** Formats a price in Singapore dollars; prices not loaded yet show a dash. */
export function sgd(value: number | null | undefined) {
  if (value == null) return "S$ —";
  return `S$ ${value.toFixed(2)}`;
}
