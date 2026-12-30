/** How many items still need doing. */
export function countLeft(items) {
  return items.filter((item) => !item.done).length;
}

/** How much is left, in words. */
export function describeLeft(items) {
  if (items.length === 0) return "Nothing here yet";
  const left = countLeft(items);
  return left === 0 ? "All done" : `${left} left`;
}
