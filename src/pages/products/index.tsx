import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  console.log(products);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []); // ✅ validasi array
    }
    fetchData();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Products</h1>
      <Link href="/products/create">
        <p>new product</p>
      </Link>
      <ul>
        {products?.map((p) => (
          <li key={p.id} style={{ margin: "12px 0" }}>
            <img
              src={p.thumbnail}
              alt={p.title}
              width={80}
              style={{ objectFit: "cover", marginRight: 12 }}
            />
            <Link href={`/products/${p.id}`}>
              <a>{p.title}</a>
            </Link>
            {" — "}
            {p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
