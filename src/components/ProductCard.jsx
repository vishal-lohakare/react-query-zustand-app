import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="bg-gray-100 h-56 sm:h-64 flex items-center justify-center overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content Container */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Title */}
        <h2 className="font-bold text-base sm:text-lg text-gray-900 mb-2 line-clamp-2 leading-tight">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 flex-grow">
          {product.description.slice(0, 70)}...
        </p>

        {/* Price */}
        <div className="mb-5 pb-5 border-t border-gray-200 pt-4">
          <p className="text-2xl sm:text-3xl font-bold text-blue-600">
            ₹{product.price}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <Link
            to={`/products/${product.id}`}
            className="w-full text-center text-blue-600 font-semibold py-2.5 px-4 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors duration-200 text-sm sm:text-base"
          >
            View Details
          </Link>

          <button
            onClick={() => addToCart(product)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 text-sm sm:text-base active:bg-blue-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
