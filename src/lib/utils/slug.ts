export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 200);
}

export function generateUniqueSlug(text: string, id?: string): string {
  const base = generateSlug(text);
  if (id) {
    const shortId = id.substring(0, 8);
    return `${base}-${shortId}`;
  }
  return `${base}-${Date.now().toString(36)}`;
}
