import { formatPrice } from "../../utils/priceUtils";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="shadow-sm rounded-lg p-4 bg-white shadow">
      <div className="w-full h-48 bg-gray-100 rounded-md flex items-center justify-center mb-4">
      <img
        src={product.image}
        alt={product.name}
        className="max-h-full h-40 max-w-full object-contain" /*"w-full h-40 object-cover mb-2" */
      />
      </div>
      <h3 className="font-semibold">{product.name}</h3>

      <p className="text-primary font-bold">
        {formatPrice(product.price)}
      </p>

      <button
        className="cursor-pointer mt-2 bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => onAdd(product)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
