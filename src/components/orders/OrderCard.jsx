

const OrderCard = ({ order }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex justify-between">
        <div>
          <h3 className="font-semibold">{order.id}</h3>
          <p className="text-sm text-gray-500">
            {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>

        <span className="text-green-600 font-medium">
          {order.status}
        </span>
      </div>

      <div className="mt-3 text-sm text-gray-600">
        Items: {order.items.length}
      </div>

      <div className="mt-2 font-bold">
        Total: ₹{order.total}
      </div>
    </div>
  );
};

export default OrderCard;