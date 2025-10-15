import { useState } from "react";
import { useRouter } from "next/router";

export default function NewProduct() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: 0,
    discountPercentage: 0,
    rating: 0,
    stock: 0,
    brand: "",
    category: "",
    thumbnail: "",
    images: "",
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = {
      ...form,
      price: Number(form.price),
      discountPercentage: Number(form.discountPercentage),
      rating: Number(form.rating),
      stock: Number(form.stock),
      images: form.images ? form.images.split(",").map((s) => s.trim()) : [],
    };

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/");
    } else {
      alert("Error creating product");
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>New Product</h2>
      <form onSubmit={submit}>
        <div>
          <label>Title</label>
          <br />
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div>
          <label>Price</label>
          <br />
          <input
            type="number"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
          />
        </div>
        <div>
          <label>Thumbnail URL</label>
          <br />
          <input
            value={form.thumbnail}
            onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
          />
        </div>
        <div>
          <label>Images (comma separated URLs)</label>
          <br />
          <input
            value={form.images}
            onChange={(e) => setForm({ ...form, images: e.target.value })}
          />
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
