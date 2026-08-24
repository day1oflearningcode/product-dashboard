"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase/client";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceFilter, setPriceFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Map each price option directly to min/max numerical bounds
  const priceRanges = {  "all": { min: 0, max: 1000000000 },  "1-20": { min: 1, max: 20 },  "20-200": { min: 20, max: 200 },  "200+": { min: 200, max: 1000000000 },
  };

  useEffect(() => {
    async function getProducts() {
      setLoading(true);

      const { min, max } = priceRanges[priceFilter];

      // Pure chained query following the slide pattern
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .ilike("name", `%${searchTerm}%`)
        .gte("price", min)
        .lte("price", max);

      if (error) {
        console.error("Error fetching products:", error.message);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    }

    getProducts();
  }, [searchTerm, priceFilter]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">Product Catalog</h1>
              <p className="text-gray-600">Explore our products below.</p>
            </div>

            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="p-2 border border-gray-300 rounded-lg w-full md:w-64 bg-white"
            />
          </div>

          <div className="flex gap-2 mt-4 items-center">
            <span className="font-bold text-sm">Price:</span>

            <button
              onClick={() => setPriceFilter("all")}
              className={`px-3 py-1 rounded text-sm ${priceFilter === "all" ? "bg-black text-white" : "bg-white"}`}
            >
              All
            </button>

            <button
              onClick={() => setPriceFilter("1-20")}
              className={`px-3 py-1 rounded text-sm ${priceFilter === "1-20" ? "bg-black text-white" : "bg-white"}`}
            >
              $1 - $20
            </button>

            <button
              onClick={() => setPriceFilter("20-200")}
              className={`px-3 py-1 rounded text-sm ${priceFilter === "20-200" ? "bg-black text-white" : "bg-white"}`}
            >
              $20 - $200
            </button>

            <button
              onClick={() => setPriceFilter("200+")}
              className={`px-3 py-1 rounded text-sm ${priceFilter === "200+" ? "bg-black text-white" : "bg-white"}`}
            >
              $200+
            </button>
          </div>
        </header>

        {loading ? (
          <p className="text-center py-10">Loading catalog...</p>
        ) : products.length === 0 ? (
          <p className="text-center py-10">No products found.</p>
        ) : (
          <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="bg-white border rounded-lg p-4 block hover:shadow-lg transition"
              >
                <img
                  src={product.image_url || "https://via.placeholder.com/150"}
                  alt={product.name || "Product image"}
                  className="w-full h-40 object-contain mb-4"
                />

                <p className="text-xs text-gray-500 uppercase font-bold">
                  {product.brand || "Generic"}
                </p>
                <h3 className="font-bold text-gray-800 text-lg">
                  {product.name || product.title}
                </h3>
                <p className="text-green-600 font-bold mt-2">
                  ${Number(product.price || 0).toFixed(2)}
                </p>
              </Link>
            ))}
          </main>
        )}
      </div>
    </div>
  );
}