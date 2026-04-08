/**
 * Parse a price string like "$29.99" into a float.
 */
export function parsePrice(priceString: string): number {
  return parseFloat(priceString.replace('$', ''));
}
