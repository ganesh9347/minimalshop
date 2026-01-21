import ProductCard from "./ProductCard";

const ProductGrid = ({ products, onAdd }) => {
  return (
    <div className="grid grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
};

export default ProductGrid;
