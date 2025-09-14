import React, { useEffect, useState } from 'react';
import StarRatings from 'react-star-ratings';
import { useAppContext } from '../Context/AppContext'; // ✅ use AppContext

const TopRated = () => {
  const [topProducts, setTopProducts] = useState([]);
  const { axios, user } = useAppContext(); // ✅ get axios & user

  useEffect(() => {
    fetchTopRatedProducts();
  }, []);

  const fetchTopRatedProducts = async () => {
    try {
      const response = await axios.get('/api/product/top-rated'); // ✅ baseURL auto
      if (response.data?.success) {
        setTopProducts(response.data.products);
      }
    } catch (error) {
      console.error("Error fetching top rated products:", error);
    }
  };

  const handleRatingChange = async (productId, newRating) => {
    try {
      const response = await axios.post('/api/rating/add', {
        userId: user._id,
        productId,
        rating: newRating,
      });

      if (response.data.success) {
        fetchTopRatedProducts();
      }
    } catch (error) {
      console.error("Error submitting rating:", error);
    }
  };

  return (
    <div className="my-16 px-4">
      <h2 className="text-2xl font-semibold mb-6 text-center">Top Rated Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {topProducts.map((product) => (
          <div key={product._id} className="border rounded-lg shadow p-4 hover:shadow-md transition">
            <img
              src={product.image[0]}
              alt={product.name}
              className="h-40 w-full object-cover rounded mb-3"
            />
            <h3 className="text-lg font-bold mb-1">{product.name}</h3>
            <p className="text-sm text-gray-600 mb-1">Rs.{product.price.toFixed(2)}</p>

            <StarRatings
              rating={product.rating}
              starRatedColor="orange"
              starHoverColor="orange"
              changeRating={user ? (newRating) => handleRatingChange(product._id, newRating) : null}
              numberOfStars={5}
              name={`rating-${product._id}`}
              starDimension="20px"
              starSpacing="2px"
            />

            <div className="text-xs text-gray-500 mt-1">
              Average Rating: {(product.rating || 0).toFixed(1)} ⭐
            </div>

            {!user && (
              <p className="text-sm text-red-500 mt-2">Login to rate this product</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRated;
