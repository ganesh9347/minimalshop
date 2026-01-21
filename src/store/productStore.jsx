import { proxy } from "valtio";

export const productStore = proxy({
  products: [],
});
