import { formatPrice } from "../../utils/priceUtils";

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  return (
    <div className="flex justify-between items-center border-b py-3">
      <div>
        <h4 className="font-semibold">{item.name}</h4>
        <p className="text-sm text-gray-500">
          {formatPrice(item.price)}
        </p>

        <div className="flex items-center mt-2">
          <button
            className="cursor-pointer px-2 border"
            onClick={() => onDecrease(item.id)}
          >
            -
          </button>

          <span className="px-3">{item.qty}</span>

          <button
            className="cursor-pointer px-2 border"
            onClick={() => onIncrease(item.id)}
          >
            +
          </button>
        </div>
      </div>

      <div className="text-right">
        <p className="font-bold">
          {formatPrice(item.price * item.qty)}
        </p>

        <button
          className="text-red-500 text-sm mt-2"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
