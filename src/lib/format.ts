/** "№ 007" style catalogue number. */
export function catNo(n: number) {
  return `№ ${String(n).padStart(3, "0")}`;
}
