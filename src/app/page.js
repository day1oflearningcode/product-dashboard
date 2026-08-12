"use client";

import { useState } from 'react';

export default function StoreCatalog() {
  const [product, setProduct] = useState({
    name: '',
    price: '',
    quantity: '',
    imageUrl: ''
  });

  const [productsList, setProductsList] = useState([]);
  


  const handleAddToCart = (itemToAdd) => {
    if (itemToAdd.quantity <= 0) return;

    setProductsList((prevList) =>
      prevList.map((item) =>
        item.name === itemToAdd.name
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.name === itemToAdd.name);
      if (existingItem) {
        return prevCart.map((item) =>
          item.name === itemToAdd.name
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
      [name]: value
    }));
  };

  const handleAdd = () => {
    if (!product.name || !product.price) return;

    setProductsList((prevList) => [
      ...prevList,
      {
        ...product,
        price: Number(product.price),
        quantity: Number(product.quantity || 0)
      }
    ]);

    setProduct({ name: '', price: '', quantity: '', imageUrl: '' });
  };

  return (
    <div
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: 'sans-serif'
      }}
    >
      <div
        style={{
          display: 'grid',
          gap: '12px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          alignItems: 'end',
          marginBottom: '24px'
        }}
      >
        <input
          type="text"
          name="imageUrl"
          placeholder="Image URL"
          value={product.imageUrl}
          onChange={handleChange}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <input
          type="number"
          name="price"
          placeholder="Price ($)"
          value={product.price}
          onChange={handleChange}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />

        <button
          onClick={handleAdd}
          style={{
            padding: '10px',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Add Product
        </button>
      </div>

      <h2>Store Items</h2>
      {productsList.length === 0 ? (
        <p style={{ color: '#666' }}>No products added yet.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px'
          }}
        >
          {productsList.map((item, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '16px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div
                style={{
                  height: '150px',
                  backgroundColor: '#f9f9f9',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  marginBottom: '12px',
                  display: 'flex',
                  flexDirection: 'row'
                }}
              >
                <img
                  src={item.imageUrl || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuOKJGJCmW8eL1Fm7DFr60b6bbMfy38m9XIIU95TuhBg&s=10'}
                  alt={item.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{item.name}</h4>
                <p style={{ margin: '4px 0', fontWeight: 'bold', color: '#2e7d32' }}>
                  ${Number(item.price || 0).toFixed(2)}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
                    Stock: {item.quantity || 0} units
                  </p>
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={item.quantity <= 0}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '18px',
                      cursor: item.quantity <= 0 ? 'not-allowed' : 'pointer',
                      opacity: item.quantity <= 0 ? 0.4 : 1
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
    </div>
  );
}