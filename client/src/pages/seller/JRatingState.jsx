import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import axios from "axios";

export default function JRatingState() {
  const [reviewData, setReviewData] = useState([]);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const { data } = await axios.get("/api/product/top-rated");
        if (data.success) {
          const allRatings = data.products.flatMap((product) => product.ratingDetails || []);

          const starCounts = [0, 0, 0, 0, 0, 0]; // index 1 to 5 used
          allRatings.forEach((r) => {
            const rounded = Math.round(r.rating);
            if (rounded >= 1 && rounded <= 5) starCounts[rounded]++;
          });

          const total = starCounts.reduce((a, b) => a + b, 0);
          const starStats = [5, 4, 3, 2, 1].map((s) => ({
            stars: s,
            percentage: total ? Math.round((starCounts[s] / total) * 100) : 0,
          }));

          setReviewData(starStats);
        }
      } catch (err) {
        console.error("Error fetching rating stats:", err);
      }
    };

    fetchRatings();
  }, []);

  return (
    <div className="max-w-md p-6 bg-white rounded-2xl shadow-md relative">
      <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
        <X size={20} />
      </button>
      <h2 className="text-2xl font-semibold mb-6">Top Rating Summary</h2>
      <div className="space-y-4">
        {reviewData.map((review) => (
          <div key={review.stars} className="flex items-center">
            <div className="w-6 font-medium text-sm text-gray-700">{review.stars}</div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-yellow-500 mx-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l2.09 6.26H21l-5.45 3.96L17.64 20 12 15.77 6.36 20l1.09-7.78L2 8.26h6.91z" />
            </svg>
            <div className="flex-1 mx-2">
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="h-2.5 rounded-full"
                  style={{
                    width: `${review.percentage}%`,
                    background: "linear-gradient(to right, #ff5f6d, #ffc371)",
                  }}
                ></div>
              </div>
            </div>
            <div className="w-10 text-sm text-gray-600">{review.percentage}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
