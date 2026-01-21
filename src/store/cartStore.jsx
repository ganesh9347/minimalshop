import { proxy } from "valtio";

export const cartStore = proxy({
  items: [],
  isOpen: false
});
