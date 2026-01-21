import { useSnapshot } from "valtio";
import { cartStore } from "../store/cartStore";

export const useCart = () => {
  const snap = useSnapshot(cartStore);

  const addToCart = (product) => {
    const existing = cartStore.items.find(i => i.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cartStore.items.push({ ...product, qty: 1 });
    }
  };

  const removeFromCart = (id) => {
    cartStore.items = cartStore.items.filter(i => i.id !== id);
  };

  const increaseQty = (id) => {
    const item = cartStore.items.find(i => i.id === id);
    if (item) item.qty += 1;
  };

  const decreaseQty = (id) => {
    const item = cartStore.items.find(i => i.id === id);
    if (item && item.qty > 1) item.qty -= 1;
  };

  const totalPrice = () => {
    return snap.items.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
  };

  const toggleCart = () => {
    cartStore.isOpen = !cartStore.isOpen;
  };

  return {
    cart: snap.items,
    isOpen: snap.isOpen,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
    toggleCart,
  };
};





















/*import { useSnapshot } from "valtio";
import { cartStore } from "../store/cartStore";

export const useCart = () => {
  const snap = useSnapshot(cartStore);

  const addToCart = (product) => {
    cartStore.items.push(product);
  };

  const totalPrice = () => {
    return snap.items.reduce((acc, p) => acc + p.price, 0);
  };

  return {
    cart: snap.items,
    addToCart,
    totalPrice,
  };
};  */
