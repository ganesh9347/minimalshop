import { useOrders } from "../hooks/useOrders";
import OrderCard from "../components/orders/OrderCard";
import Header from "../components/layout/Header";

const OrdersPage = () => {
  const { orders } = useOrders();

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">My Orders</h1>

        {orders.length === 0 && (
          <p className="text-gray-500">
            You haven’t placed any orders yet.
          </p>
        )} 

        <div className="space-y-4">
          {orders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
