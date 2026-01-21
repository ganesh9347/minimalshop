import { useEffect } from "react";
import { useSnapshot } from "valtio";
import { productStore } from "../store/productStore";
import { fetchProducts } from "../services/productService";

export const useProducts = () => {
  const snap = useSnapshot(productStore);

  useEffect(() => {
    const load = async () => {
      productStore.products = await fetchProducts();
    };
    load();
  }, []);

  return {
    products: snap.products,
  };
};
