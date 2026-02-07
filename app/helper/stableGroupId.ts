export function toStableGroupId(label: string): string {
  return String(label)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-:]+/g, "");
}
