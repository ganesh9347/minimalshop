import { useSnapshot } from "valtio";
import { orderStore } from "../store/orderStore";
import { cartStore } from "../store/cartStore";
import { generateOrderId } from "../utils/orderUtils";

export const useOrders = () => {
  const snap = useSnapshot(orderStore);

  const createOrder = (total) => {
    const newOrder = {
      id: generateOrderId(),
      items: [...cartStore.items],
      total,
      status: "Placed",
      createdAt: new Date().toISOString()
    };

    orderStore.orders.unshift(newOrder);

    // clear cart after order
    cartStore.items = [];
    cartStore.isOpen = false;
  };

  return {
    orders: snap.orders,
    createOrder
  };
};
