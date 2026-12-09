// Năm 2 chữ số từ createdAt — hiển thị dạng tag "Sự kiện ’25"
export function projectYear(p) {
  if (!p?.createdAt) return '';
  const y = new Date(p.createdAt).getFullYear();
  return Number.isFinite(y) ? `’${String(y).slice(-2)}` : '';
}

export function trimStringEnds(value) {
  if (typeof value === 'string') return value.trimEnd();
  if (Array.isArray(value)) return value.map(trimStringEnds);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, trimStringEnds(item)])
    );
  }
  return value;
}
