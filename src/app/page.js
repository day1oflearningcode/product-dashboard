"use client";

import { useEffect, useState } from "react";


export default function StoreCatalog() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    imageUrl: "",
  });

  const [productsList, setProductsList] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbError, setDbError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setDbError(null);

      const { data, error } = await supabase.from("products").select("*");

      if (error) {
        console.error("Error fetching products:", error);
        setDbError(error.message);
      } else if (data) {
        setProductsList(data);
      }
      setLoading(false);
    }

    fetchProducts();
  }, []);

  const handleAdd = async () => {
    if (!product.name || !product.price) {
      alert("Please provide at least a product name and price.");
      return;
    }

    setIsSubmitting(true);

    const newProductPayload = {
      name: product.name,
      price: Number(product.price),
      quantity: Number(product.quantity || 0),
      image_url: product.imageUrl || null,
    };

    const { data, error } = await supabase
      .from("products")
      .insert([newProductPayload])
      .select();

    if (error) {
      console.error("Full Supabase Insert Error:", error);
      alert(
        `Failed to save product: ${error.message}\n\n` +
        `Tip: Verify column names in Supabase match '${Object.keys(newProductPayload).join(", ")}'`
      );
    } else if (data) {
      setProductsList((prevList) => [...prevList, ...data]);
      setProduct({ name: "", price: "", quantity: "", imageUrl: "" });
      alert("Product saved successfully!");
    }

    setIsSubmitting(false);
  };

  const handleAddToCart = async (itemToAdd) => {
    if (itemToAdd.quantity <= 0) return;

    const newStock = itemToAdd.quantity - 1;

    const { error } = await supabase
      .from("products")
      .update({ quantity: newStock })
      .eq("id", itemToAdd.id);

    if (error) {
      console.error("Error updating stock in database:", error);
      alert(`Failed to update stock: ${error.message}`);
      return;
    }

    setProductsList((prevList) =>
      prevList.map((item) =>
        item.id === itemToAdd.id ? { ...item, quantity: newStock } : item
      )
    );

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === itemToAdd.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === itemToAdd.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...itemToAdd, cartQuantity: 1 }];
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  );

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Store Catalog</h1>

      <div
        style={{
          display: "grid",
          gap: "12px",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          alignItems: "end",
          marginBottom: "24px",
          backgroundColor: "#f9f9f9",
          padding: "16px",
          borderRadius: "8px",
          border: "1px solid #eee",
        }}
      >
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>Image URL</label>
          <input
            type="text"
            name="imageUrl"
            placeholder="https://..."
            value={product.imageUrl}
            onChange={handleChange}
            style={{ padding: "8px", width: "100%", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>Product Name *</label>
          <input
            type="text"
            name="name"
            placeholder="Item name"
            value={product.name}
            onChange={handleChange}
            style={{ padding: "8px", width: "100%", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>Price ($) *</label>
          <input
            type="number"
            name="price"
            placeholder="0.00"
            value={product.price}
            onChange={handleChange}
            style={{ padding: "8px", width: "100%", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>Quantity</label>
          <input
            type="number"
            name="quantity"
            placeholder="Stock count"
            value={product.quantity}
            onChange={handleChange}
            style={{ padding: "8px", width: "100%", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <button
          onClick={handleAdd}
          disabled={isSubmitting}
          style={{
            padding: "10px",
            backgroundColor: isSubmitting ? "#ccc" : "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {isSubmitting ? "Saving..." : "Add Product"}
        </button>
      </div>

      <h2>Store Items</h2>

      {dbError && (
        <div style={{ color: "red", padding: "10px", border: "1px solid red", borderRadius: "4px", marginBottom: "16px" }}>
          Database Connection Error: {dbError}
        </div>
      )}

      {loading ? (
        <p>Loading products from Supabase...</p>
      ) : productsList.length === 0 ? (
        <p style={{ color: "#666" }}>No products found in database.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {productsList.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                padding: "16px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  height: "150px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "4px",
                  overflow: "hidden",
                  marginBottom: "12px",
                }}
              >
                <img
                  src={
                    item.image_url ||
                    item.imageUrl ||
                    "https://via.placeholder.com/150"
                  }
                  alt={item.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "16px" }}>
                  {item.name}
                </h4>
                <p style={{ margin: "4px 0", fontWeight: "bold", color: "#2e7d32" }}>
                  ${Number(item.price || 0).toFixed(2)}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <p style={{ margin: "4px 0", fontSize: "12px", color: "#666" }}>
                    Stock: {item.quantity || 0} units
                  </p>
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={item.quantity <= 0}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "20px",
                      cursor: item.quantity <= 0 ? "not-allowed" : "pointer",
                      opacity: item.quantity <= 0 ? 0.3 : 1,
                    }}
                  >
                    🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cart Summary */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          backgroundColor: "#fafafa",
        }}
      >
        <h2>Shopping Cart 🛒</h2>
        {cart.length === 0 ? (
          <p style={{ color: "#666" }}>Your cart is empty.</p>
        ) : (
          <>
            <ul style={{ paddingLeft: "20px" }}>
              {cart.map((cartItem) => (
                <li key={cartItem.id} style={{ marginBottom: "8px" }}>
                  <strong>{cartItem.name}</strong> — {cartItem.cartQuantity} x ${Number(cartItem.price).toFixed(2)} = $
                  {(cartItem.price * cartItem.cartQuantity).toFixed(2)}
                </li>
              ))}
            </ul>
            <h3 style={{ marginTop: "16px", color: "#0070f3" }}>
              Total: ${cartTotal.toFixed(2)}
            </h3>
          </>
        )}
      </div>
    </div>
  );
}