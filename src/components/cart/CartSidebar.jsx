import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { useCart } from "../../hooks/useCart";
import { useOrders } from "../../hooks/useOrders";
import { useNavigate } from "react-router-dom";



const CartSidebar = () => {
  const navigate = useNavigate();

  const {
    cart,
    isOpen,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
    toggleCart
  } = useCart();


  const { createOrder } = useOrders();

  if (!isOpen) return null;

  const handleCheckout = () => {
    createOrder(totalPrice());
    navigate("/orders"); // ✅ redirect after checkout
  };

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl p-4 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Your Cart</h2>

        <button onClick={toggleCart}>✕</button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {cart.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            Cart is empty
          </p>
        )}

        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={increaseQty}
            onDecrease={decreaseQty}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      
      {cart.length > 0 && (
        <CartSummary
          total={totalPrice()}
          onCheckout={handleCheckout} // ✅
        />
      )}
    </div>
  );
};

export default CartSidebar;
