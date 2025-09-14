// import React from "react";
// import { useAppContext } from "../Context/AppContext";
// import starIcon from'../assets/star_icon.svg';
// import starDullIcon from'../assets/star_dull_icon.svg';
// import cartIcon from '../assets/cart_icon.svg';

// const ProductCard = ({product}) => {
//    const {currency,addToCart,removeFromCart,cartItems,navigate}=useAppContext()

//     return product && (
//         <div onClick={()=>{navigate(`/products/${product.category.toLowerCase()}/$
//         {product._id}`);scrollTo(0,0)}} className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white min-w-56 max-w-56 w-full">
//             <div className="group cursor-pointer flex items-center justify-center px-2">
//                 <img className="group-hover:scale-105 transition max-w-26 md:max-w-36" src={product.image[0]} alt={product.name} />
//             </div>
//             <div className="text-gray-500/60 text-sm">
//                 <p>{product.category}</p>
//                 <p className="text-gray-700 font-medium text-lg truncate w-full">{product.name}</p>
//                 <div className="flex items-center gap-0.5">
//                     {Array(5).fill('').map((_, i) => (
                       
//                        <img 
//                        key={i}
//                        className="md:w-3.5 w-3" 
//                        src={i < 4 ? starIcon : starDullIcon} 
//                        alt=""
//                      />
                        
//                     ))}
//                     <p>({4})</p>
//                 </div>
//                 <div className="flex items-end justify-between mt-3">
//                     <p className="md:text-xl text-base font-medium text-primary">
//                        {currency} ${product.offerPrice}{" "} <span className="text-gray-500/60 md:text-sm text-xs line-through">{currency}${product.price}</span>
//                     </p>
//                     <div onClick={(e)=>{e.stopPropagation();}} className="text-primary">
//                         {!cartItems[product._id] ? (
//                             <button className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/40 md:w-[80px] w-[64px] h-[34px] rounded cursor-pointer" onClick={() => addToCart(product._id)} >
//                                 <img src={cartIcon} alt="cart_icon"/>
//                                 Add
//                             </button>
//                         ) : (
//                             <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-primary/25 rounded select-none">
//                                 <button onClick={() => {removeFromCart(product._id)} } className="cursor-pointer text-md px-2 h-full" >
//                                     -
//                                 </button>
//                                 <span className="w-5 text-center">{cartItems[product._id]}</span>
//                                 <button onClick={() => {addToCart(product._id)}} className="cursor-pointer text-md px-2 h-full" >
//                                     +
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default ProductCard;

// from here
// import React from "react";

// import { useAppContext } from "../Context/AppContext";
// import starIcon from'../assets/star_icon.svg';
// import starDullIcon from'../assets/star_dull_icon.svg';
// import cartIcon from '../assets/cart_icon.svg';

// const ProductCard = ({product}) => {
//    const {currency,addToCart,removeFromCart,cartItems,navigate}=useAppContext();





//     return product && (
//         <div onClick={()=>{navigate(`/products/${product.category.toLowerCase()}/${product._id}`);

//         scrollTo(0,0)}} className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white min-w-56 max-w-56 w-full">
//             <div className="group cursor-pointer flex items-center justify-center px-2">
//                 <img className="group-hover:scale-105 transition max-w-26 md:max-w-36" src={product.image[0]} alt={product.name} />
//             </div>
//             <div className="text-gray-500/60 text-sm">
//                 <p>{product.category}</p>
//                 <p className="text-gray-700 font-medium text-lg truncate w-full">{product.name}</p>
//                 <div className="flex items-center gap-0.5">
//                     {Array(5).fill('').map((_, i) => (
                       
//                        <img 
//                        key={i}
//                        className="md:w-3.5 w-3" 
//                        src={i < 4 ? starIcon : starDullIcon} 
//                        alt=""
//                      />
                        
//                     ))}
//                     <p>({4})</p>
//                 </div>
//                 <div className="flex items-end justify-between mt-3">
//                     <p className="md:text-xl text-base font-medium text-primary">
//                        {currency} {product.offerPrice}{" "} <span className="text-gray-500/60 md:text-sm text-xs line-through">{currency}{product.price}</span>
//                     </p>
//                     <div onClick={(e)=>{e.stopPropagation();}} className="text-primary">
//                         {!cartItems[product._id] ? (
//                             <button className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/40 md:w-[80px] w-[64px] h-[34px] rounded cursor-pointer" onClick={() => addToCart(product._id)} >
//                                 <img src={cartIcon} alt="cart_icon"/>
//                                 Add
//                             </button>
//                         ) : (
//                             <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-primary/25 rounded select-none">
//                                 <button onClick={() => {removeFromCart(product._id)} } className="cursor-pointer text-md px-2 h-full" >
//                                     -
//                                 </button>
//                                 <span className="w-5 text-center">{cartItems[product._id]}</span>
//                                 <button onClick={() => {addToCart(product._id)}} className="cursor-pointer text-md px-2 h-full" >
//                                     +
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default ProductCard;


//from here we go 
import React, { useState } from "react";
import { useAppContext } from "../Context/AppContext";
import starIcon from "../assets/star_icon.svg";
import starDullIcon from "../assets/star_dull_icon.svg";
import cartIcon from "../assets/cart_icon.svg";

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems, navigate, user, axios } = useAppContext();
  const [hoveredStar, setHoveredStar] = useState(0);
  const [userRating, setUserRating] = useState(product.userRating || 0);

  const rateProduct = async (rating) => {
    setUserRating(rating);
    try {
      await axios.post("/api/rating/add", {
        productId: product._id,
        userId: user._id,
        rating,
      });
    } catch (err) {
      console.error(err.message);
    }
  };

  return product && (
    <div
      onClick={() => {
        navigate(`/products/${product.category.toLowerCase()}/${product._id}`);
        scrollTo(0, 0);
      }}
      className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white min-w-56 max-w-56 w-full"
    >
      <div className="group cursor-pointer flex items-center justify-center px-2">
        <img
          className="group-hover:scale-105 transition max-w-26 md:max-w-36"
          src={product.image[0]}
          alt={product.name}
        />
      </div>
      <div className="text-gray-500/60 text-sm">
        <p>{product.category}</p>
        <p className="text-gray-700 font-medium text-lg truncate w-full">
          {product.name}
        </p>

        {/* Dynamic Rating Stars */}
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <img
              key={i}
              src={
                i <= (hoveredStar || userRating || product.rating)
                  ? starIcon
                  : starDullIcon
              }
              onMouseEnter={() => setHoveredStar(i)}
              onMouseLeave={() => setHoveredStar(0)}
          onClick={(e) => {
  e.stopPropagation();
  if (!user) {
    import('react-hot-toast').then(({ toast }) => {
      toast.error("Please login to rate");
    });
    return;
  }
  rateProduct(i);
}}
              className="md:w-3.5 w-3 cursor-pointer"
              alt="star"
            />
          ))}
          <p>({Math.round(product.rating || 0)})</p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <p className="md:text-xl text-base font-medium text-primary">
            {currency} {product.offerPrice}{" "}
            <span className="text-gray-500/60 md:text-sm text-xs line-through">
              {currency}
              {product.price}
            </span>
          </p>
          <div
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="text-primary"
          >
            {!cartItems[product._id] ? (
              <button
                className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/40 md:w-[80px] w-[64px] h-[34px] rounded cursor-pointer"
                onClick={() => addToCart(product._id)}
              >
                <img src={cartIcon} alt="cart_icon" />
                Add
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-primary/25 rounded select-none">
                <button
                  onClick={() => {
                    removeFromCart(product._id);
                  }}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  -
                </button>
                <span className="w-5 text-center">
                  {cartItems[product._id]}
                </span>
                <button
                  onClick={() => {
                    addToCart(product._id);
                  }}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
