"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [value, setValue] = useState("");
  
  const [page, setPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=0")
      .then((response) => response.json())
      .then((data) => setProducts(data.products));
  }, []);
//filter logic
  const filteredProducts = products.filter((product) => {
    let matchesPrice = true;
    if (filter === "1-20") {
      matchesPrice = product.price >= 1 && product.price <= 20;
    } else if (filter === "20-200") {
      matchesPrice = product.price > 20 && product.price <= 200;
    } else if (filter === "200+") {
      matchesPrice = product.price > 200;
    }
//search logic
    const matchesSearch =
      product.title.toLowerCase().includes(value.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(value.toLowerCase()));

    return matchesPrice && matchesSearch;
  });
//page add and subtract logic 
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Products List</h2>
        <input
          type="text"
          placeholder="Search products..."
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setPage(1); 
          }}
          style={{
            padding: "8px 12px",
            fontSize: "14px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            width: "200px",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => { setFilter("all"); setPage(1); }}>All</button>
        <button onClick={() => { setFilter("1-20"); setPage(1); }}>1-20$</button>
        <button onClick={() => { setFilter("20-200"); setPage(1); }}>20-200$</button>
        <button onClick={() => { setFilter("200+"); setPage(1); }}>200+$</button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #e0e0e0",
              borderRadius: "8px",
              padding: "16px",
              backgroundColor: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ height: "180px", textAlign: "center", marginBottom: "12px" }}>
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>

            <span style={{ fontSize: "12px", color: "#201f1f", fontWeight: "bold" }}>
              {product.brand || "Generic"}
            </span>

            <h3 style={{ fontSize: "14px", margin: "4px 0", color: "black" }}>{product.title}</h3>

            <div style={{ marginTop: "auto", fontWeight: "bold", fontSize: "18px", color: "black" }}>
              ${product.price}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        //preview button//
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          style={{ padding: "8px 16px" }}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages || 1}
        </span>
//next button//
        <button
          onClick={() => setPage(page + 1)}
          disabled={page >= totalPages}
          style={{ padding: "8px 16px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
}