/** How many items still need doing. */
export function countLeft(items) {
  return items.filter((item) => !item.done).length;
}
