// utils/linearSearch.js

/**
 * Performs a linear search on an array of product names
 * and returns matching product objects.
 *
 * @param {Array} products - The array of product objects.
 * @param {string} query - The search term.
 * @returns {Array} - Array of matched product objects.
 */
export function linearSearch(products, query) {
  const result = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].name.toLowerCase().includes(query.toLowerCase())) {
      result.push(products[i]);
    }
  }
  return result;
}
