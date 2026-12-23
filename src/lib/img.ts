// Demo photos live in public/images/demos (Unsplash licence), so the demos
// don't depend on a third-party image service.
export function photo(id: number | string): string {
  return `/images/demos/${id}.jpg`;
}
