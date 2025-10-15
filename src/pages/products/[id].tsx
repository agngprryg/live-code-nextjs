import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  images: string[];
  thumbnail: string;
};

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then(setProduct)
      .catch(console.error);
  }, [id]);

  async function handleDelete() {
    if (!id) return;
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok || res.status === 204) {
      router.push("/");
    } else {
      alert("Delete failed");
    }
  }

  if (!product) return <div>Loading...</div>;

  return (
    <div style={{ padding: 24 }}>
      <Link href="/">
        <a>← Back</a>
      </Link>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} width={240} />
      <p>{product.description}</p>
      <p>Price: {product.price}</p>

      <button onClick={() => router.push(`/products/${product.id}/edit`)}>
        Edit
      </button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
