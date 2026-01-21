import Header from "../components/layout/Header";
import ProductGrid from "../components/products/ProductGrid";
import CartSidebar from "../components/cart/CartSidebar";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";

const ProductsPage = () => {
  const { products } = useProducts();
  const { addToCart, totalPrice } = useCart();

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="p-6">
        <ProductGrid products={products} onAdd={addToCart} />

        <div className="mt-6 text-right text-xl font-bold">
          Total: ₹{totalPrice()}
        </div>
      </div>
      <CartSidebar />
    </div>
  );
};

export default ProductsPage;
