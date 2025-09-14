// // src/utils/contentBasedRecommendation.js

// /**
//  * Recommend products based on content (category match in this case).
//  * @param {Array} purchasedProducts - Products user purchased.
//  * @param {Array} allProducts - All available products.
//  * @returns {Array} - List of recommended products.
//  */
// export function contentBasedRecommend(purchasedProducts, allProducts) {
//   const userCategories = new Set(purchasedProducts.map(p => p.category.toLowerCase()));
  
//   const recommended = allProducts.filter(product => {
//     return userCategories.has(product.category.toLowerCase()) &&
//            !purchasedProducts.some(p => p._id === product._id);
//   });

//   return recommended.slice(0, 10); // Limit to top 10
// }
// export const contentBasedRecommend = (purchasedProducts, allProducts) => {
//   const features = new Set();
//   purchasedProducts.forEach((product) => features.add(product.category));

//   const recommended = allProducts.filter(
//     (p) => features.has(p.category) && !purchasedProducts.some((pp) => pp._id === p._id)
//   );

//   return recommended;
// };

// export const contentBasedRecommend = (purchasedProducts, allProducts) => {
//   if (!purchasedProducts || purchasedProducts.length === 0) return [];
  
//   // Get all unique categories from purchased products
//   const purchasedCategories = new Set(
//     purchasedProducts.map(p => p.category.toLowerCase())
//   );

 
//   const recommendations = allProducts.filter(product => {
//     return (
//       purchasedCategories.has(product.category.toLowerCase()) &&
//       !purchasedProducts.some(p => p._id === product._id) &&
//       product.inStock
//     );
//   });

//   // Sort by rating (highest first)
//   recommendations.sort((a, b) => (b.rating || 0) - (a.rating || 0));

//   return recommendations.slice(0, 10); // Return top 10 recommendations
// };
export const contentBasedRecommend = (purchasedProducts, allProducts) => {
  if (!purchasedProducts || purchasedProducts.length === 0) return [];

  const purchasedCategories = new Set(
    purchasedProducts.map(p => p.category.toLowerCase())
  );

  const recommendations = allProducts.filter(product => {
    return (
      purchasedCategories.has(product.category.toLowerCase()) &&
      !purchasedProducts.some(p => p._id === product._id) &&
      product.inStock
    );
  });

  recommendations.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  return recommendations.slice(0, 10);
};
