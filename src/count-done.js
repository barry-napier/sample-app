/** How many items are finished. */
export function countDone(items) {
  return items.filter((item) => item.done).length;
}
