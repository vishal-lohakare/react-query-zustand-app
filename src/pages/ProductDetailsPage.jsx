import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "../api/productsApi";
import { useCartStore } from "../store/cartStore";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const addToCart = useCartStore((state) => state.addToCart);

  const {
    data: product,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });

  if (isPending) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">
            Loading product details...
          </p>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-red-600 text-lg font-medium">{error.message}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 max-w-7xl mx-auto">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-8 transition-colors"
        >
          <span>←</span>
          <span>Back to Products</span>
        </Link>

        {/* Product Details Card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 p-6 sm:p-8 lg:p-12">
            {/* Image Section */}
            <div className="flex items-center justify-center bg-gray-100 rounded-xl p-6 sm:p-8">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="max-w-sm w-full h-auto object-contain"
              />
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-between">
              {/* Product Info */}
              <div>
                {/* Title */}
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.title}
                </h1>

                {/* Description */}
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
                  {product.description}
                </p>

                {/* Price Highlight */}
                <div className="mb-8 pb-8 border-b-2 border-gray-200">
                  <p className="text-sm text-gray-600 mb-2 font-medium">
                    Price
                  </p>
                  <p className="text-4xl sm:text-5xl font-bold text-blue-600">
                    ₹{product.price}
                  </p>
                </div>

                {/* Product Details Grid */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium mb-1">
                      Brand
                    </p>
                    <p className="text-base font-semibold text-gray-900">
                      {product.brand}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium mb-1">
                      Category
                    </p>
                    <p className="text-base font-semibold text-gray-900">
                      {product.category}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium mb-1">
                      Rating
                    </p>
                    <p className="text-base font-semibold text-gray-900">
                      {product.rating} ⭐
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium mb-1">
                      Stock
                    </p>
                    <p
                      className={`text-base font-semibold ${
                        product.stock > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {product.stock > 0
                        ? `${product.stock} in stock`
                        : "Out of stock"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 sm:py-4 px-6 rounded-lg transition-colors duration-200 text-base sm:text-lg active:bg-blue-800"
                >
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>
                <Link
                  to="/"
                  className="w-full text-center text-blue-600 font-bold py-3 sm:py-4 px-6 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors duration-200 text-base sm:text-lg"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
