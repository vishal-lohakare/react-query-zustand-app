import { Link, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import { useCartStore } from "./store/cartStore";

export default function App() {
  const cartItems = useCartStore((state) => state.cartItems);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Logo/Branding */}
            <Link
              to="/"
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg sm:text-xl">
                  🛍️
                </span>
              </div>
              <span className="font-bold text-lg sm:text-xl text-gray-900 hidden sm:inline">
                Product Store
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-4 sm:gap-8">
              <Link
                to="/"
                className="text-sm sm:text-base font-medium text-gray-700 hover:text-blue-600 transition px-2 py-1"
              >
                Products
              </Link>

              <Link
                to="/cart"
                className="relative inline-flex items-center gap-1 sm:gap-2 text-sm sm:text-base font-medium text-gray-700 hover:text-blue-600 transition px-3 sm:px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                <span className="text-lg">🛒</span>
                <span className="hidden sm:inline">Cart</span>
                {totalCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </>
  );
}
