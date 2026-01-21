import { proxy } from "valtio";

export const orderStore = proxy({
  orders: []
});

