export function addRecent(list: string[], city: string): string[] {
  const trimmed = city.trim();
  if (!trimmed) return list;

  const filtered = list.filter(
    (item) => item.toLowerCase() !== trimmed.toLowerCase()
  );

  return [trimmed, ...filtered].slice(0, 5);
}

export function removeRecent(list: string[], city: string): string[] {
  return list.filter(
    (item) => item.toLowerCase() !== city.trim().toLowerCase()
  );
}