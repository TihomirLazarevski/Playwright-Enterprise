export interface Product {
  id: string;
  name: string;
  price: number;
}
export function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    p.id.length > 0 &&
    typeof p.name === 'string' &&
    p.name.trim().length > 0 &&
    typeof p.price === 'number' &&
    Number.isFinite(p.price) &&
    p.price >= 0
  );
}
