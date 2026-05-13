export function History(history: string[], entry?: string): string[] {
  if (!entry) return history;
  const newHistory = [entry, ...history].slice(0, 3);
  return newHistory;
}