// // // src/Components/Recommendation.jsx

// // import React, { useEffect, useState } from 'react';
// // import ProductCard from './ProductCard';
// // import { useAppContext } from '../Context/AppContext';
// // import { contentBasedRecommend } from '../utils/contentBasedRecommendation';

// // const Recommendation = () => {
// //   const { user, axios, products } = useAppContext();
// //   const [recommended, setRecommended] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchPurchased = async () => {
// //       try {
// //         const { data } = await axios.get('/api/user/purchased-products');
// //         if (data.success && data.products.length > 0) {
// //           const recs = contentBasedRecommend(data.products, products);
// //           setRecommended(recs);
// //         }
// //       } catch (err) {
// //         console.error('Recommendation error:', err.message);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (user) fetchPurchased();
// //   }, [user, products]);

// //   if (!user) return <p className="mt-10">Login to see personalized recommendations</p>;
// //   if (loading) return <p className="mt-10">Loading recommendations...</p>;
// //   if (recommended.length === 0) return <p className="mt-10">No recommendations found.</p>;

// //   return (
// //     <div className="mt-16">
// //       <p className="text-2xl md:text-3xl font-medium">Recommended for You</p>
// //       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 ms:gap-6 lg:grid-cols-5 mt-6">
// //         {recommended.map((product, index) => (
// //           <ProductCard key={index} product={product} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Recommendation;
// // import React, { useEffect, useState } from 'react';
// // import { useAppContext } from '../Context/AppContext';
// // import ProductCard from './ProductCard';
// // import { contentBasedRecommend } from '../utils/contentBasedRecommendation';

// // const Recommendation = () => {
// //   const { user, axios, products } = useAppContext();
// //   const [recommended, setRecommended] = useState([]);

// //   useEffect(() => {
// //     const fetchPurchased = async () => {
// //       try {
// //         // const { data } = await axios.get('/api/user/purchased-products');
// //         const { data } = await axios.get('/api/user/purchased-products');

// //         if (data.success) {
// //           const recs = contentBasedRecommend(data.products, products);
// //           setRecommended(recs);
// //         }
// //       } catch (err) {
// //         console.error(err);
// //       }
// //     };

// //     if (user) fetchPurchased();
// //   }, [user, products]);

// //   if (!user) return <div className='mt-10'>Login to see recommendations</div>;
// //   if (recommended.length === 0) return <div className='mt-10'>No recommendations found</div>;

// //   return (
// //     <div className='mt-10'>
// //       <h2 className='text-2xl font-semibold mb-4'>Recommended for You</h2>
// //       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
// //         {recommended.map((product, i) => (
// //           <ProductCard key={i} product={product} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Recommendation;

// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../Context/AppContext';
// import ProductCard from './ProductCard';
// import { contentBasedRecommend } from '../utils/contentBasedRecommendation';

// const Recommendation = () => {
//   const { user, axios, products } = useAppContext();
//   const [recommended, setRecommended] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchRecommendations = async () => {
//       try {
//         if (!user) {
//           setLoading(false);
//           return;
//         }

//         const { data } = await axios.get('/api/user/purchased-products');
        
//         if (data.success && data.products.length > 0) {
//           const recs = contentBasedRecommend(data.products, products);
//           setRecommended(recs);
//         }
//       } catch (err) {
//         console.error('Recommendation error:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRecommendations();
//   }, [user, products]);

//   if (!user) return (
//     <div className='mt-10 text-center'>
//       Login to see personalized recommendations
//     </div>
//   );

//   if (loading) return (
//     <div className='mt-10 text-center'>
//       Loading recommendations...
//     </div>
//   );

//   if (recommended.length === 0) return (
//     <div className='mt-10 text-center'>
//       No recommendations found. Make some purchases to get recommendations!
//     </div>
//   );

//   return (
//     <div className='mt-16'>
//       <p className='text-2xl md:text-3xl font-medium'>Recommended For You</p>
//       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 ms:gap-6 lg:grid-cols-5 mt-6'>
//         {recommended
//           .filter(product => product.inStock)
//           .slice(0, 5)
//           .map((product, index) => (
//             <ProductCard key={index} product={product} />
//           ))}
//       </div>
//     </div>
//   );
// };

// export default Recommendation;
// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../Context/AppContext';
// import ProductCard from './ProductCard';
// import { contentBasedRecommend } from '../utils/contentBasedRecommendation';

// const Recommendation = () => {
//   const { user, axios, products } = useAppContext();
//   const [recommended, setRecommended] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchRecommendations = async () => {
//       try {
//         if (!user || products.length === 0) {
//           setLoading(false);
//           return;
//         }

//         const { data } = await axios.get('/api/user/purchased-products');

//         if (data.success && data.products.length > 0) {
//           const recs = contentBasedRecommend(data.products, products);
//           setRecommended(recs);
//         }
//       } catch (err) {
//         console.error('Recommendation error:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRecommendations();
//   }, [user, products]); // ✅ Dependency ensures it only runs when both are ready

//   if (!user) {
//     return (
//       <div className='mt-10 text-center'>
//         Login to see personalized recommendations
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className='mt-10 text-center'>
//         Loading recommendations...
//       </div>
//     );
//   }

//   if (recommended.length === 0) {
//     return (
//       <div className='mt-10 text-center'>
//         No recommendations found. Make some purchases to get recommendations!
//       </div>
//     );
//   }

//   return (
//     <div className='mt-16'>
//       <p className='text-2xl md:text-3xl font-medium'>Recommended For You</p>
//       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6'>
//         {recommended
//           .filter(product => product.inStock)
//           .slice(0, 10)
//           .map((product, index) => (
//             <ProductCard key={index} product={product} />
//           ))}
//       </div>
//     </div>
//   );
// };

// export default Recommendation;
import React, { useEffect, useState } from 'react';
import { useAppContext } from '../Context/AppContext';
import ProductCard from './ProductCard';
import { contentBasedRecommend } from '../utils/contentBasedRecommendation';

const Recommendation = () => {
  const { user, axios, products } = useAppContext();
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        if (!user || products.length === 0) {
          setLoading(false);
          return;
        }

        const { data } = await axios.get('/api/user/purchased-products');

        if (data.success && data.products.length > 0) {
          const recs = contentBasedRecommend(data.products, products);
          setRecommended(recs);
        }
      } catch (err) {
        console.error('Recommendation error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [user, products]);

  if (!user) {
    return (
      <div className='mt-10 text-center'>
        Login to see personalized recommendations
      </div>
    );
  }

  if (loading) {
    return (
      <div className='mt-10 text-center'>
        Loading recommendations...
      </div>
    );
  }

  if (recommended.length === 0) {
    const fallback = products.filter(p => p.inStock).slice(0, 5);
    return (
      <div className='mt-16'>
        <p className='text-2xl md:text-3xl font-medium text-center'>
          Recommendation for you
        </p>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 ms:gap-6 lg:grid-cols-5 mt-6'>
          {fallback.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className='mt-16'>
      <p className='text-2xl md:text-3xl font-medium'>Recommended For You</p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6'>
        {recommended
          .filter(product => product.inStock)
          .slice(0, 10)
          .map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
      </div>
    </div>
  );
};

export default Recommendation;
