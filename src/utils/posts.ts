export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '1 min read';
  const cleaned = body
    .replace(/^import\s.+$/gm, '')
    .replace(/<[A-Z][A-Za-z0-9]*[^>]*\/>/g, ' ')
    .replace(/```[\s\S]*?```/g, (block) => {
      // Code blocks still take reading time, weighted modestly
      const tokens = block.trim().split(/\s+/).length;
      return ' word '.repeat(Math.ceil(tokens * 0.45));
    })
    .replace(/[#>*_`[\]()]/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function formatIsoDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatHumanDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
