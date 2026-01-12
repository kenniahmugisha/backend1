import { useSearchParams, Link } from "react-router-dom";

const sampleProducts = [
  { id: 1, name: "Shoes", category: "fashion" },
  { id: 2, name: "Phone", category: "electronics" },
  { id: 3, name: "T-Shirt", category: "fashion" },
];

export default function Products() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const filteredProducts = category
    ? sampleProducts.filter(p => p.category === category)
    : sampleProducts;

  return (
    <div>
      <h1>Products</h1>
      {filteredProducts.map(p => (
        <div key={p.id}>
          <Link to={`/products/${p.id}`}>{p.name}</Link>
        </div>
      ))}
    </div>
  );
}
