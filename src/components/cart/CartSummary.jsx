import { formatPrice } from "../../utils/priceUtils";

const CartSummary = ({ total, onCheckout }) => {
  return (
    <div className="p-4 border-t">
      <div className="flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      <button
        className="cursor-pointer w-full mt-4 bg-blue-600 text-white py-2 rounded"
        onClick={onCheckout}
      >
        Checkout
      </button>
    </div>
  );
};

export default CartSummary;
