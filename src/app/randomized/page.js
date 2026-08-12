'use client'
import React, { useState } from "react";

const tops = {
  sunny: ["👕 T-Shirt", "👚 Crop Top", "👕 Polo"],
  cloudy: ["🧥 Jacket", "👕 Hoodie", "👕 Long Sleeve"],
  rainy: ["🧥 Raincoat", "☂️ Hoodie", "🧥 Windbreaker"],
};

const bottoms = {
  sunny: ["🩳 Shorts", "👖 Jeans", "👖 Skirt"],
  cloudy: ["👖 Jeans", "👖 Cargo", "👖 Joggers"],
  rainy: ["👖 Waterproof Pants", "👖 Jeans", "👖 Black Pants"],
};

const shoes = {
  sunny: ["👟 Sneakers", "🩴 Sandals", "👟 Converse"],
  cloudy: ["👟 Running Shoes", "🥾 Boots", "👟 Sneakers"],
  rainy: ["🥾 Rain Boots", "👟 Waterproof Shoes", "🥾 Boots"],
};

export default function OutfitGenerator() {
  const [top, setTop] = useState("");
  const [bottom, setBottom] = useState("");
  const [shoe, setShoe] = useState("");

  const generateSunnyOutfit = () => {
    setTop(tops.sunny[Math.floor(Math.random() * tops.sunny.length)]);
    setBottom(bottoms.sunny[Math.floor(Math.random() * bottoms.sunny.length)]);
    setShoe(shoes.sunny[Math.floor(Math.random() * shoes.sunny.length)]);
  };
  const generateCloudyOutfit = () => {
  setTop(tops.cloudy[Math.floor(Math.random() * tops.cloudy.length)]);
    setBottom(bottoms.cloudy[Math.floor(Math.random() * bottoms.cloudy.length)]);
    setShoe(shoes.cloudy[Math.floor(Math.random() * shoes.cloudy.length)]);
  }

  const generateRainyOutfit = () => {
  setTop(tops.rainy[Math.floor(Math.random() * tops.rainy.length)]);
    setBottom(bottoms.rainy[Math.floor(Math.random() * bottoms.rainy.length)]);
    setShoe(shoes.rainy[Math.floor(Math.random() * shoes.rainy.length)]);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={generateSunnyOutfit}>☀️ Sunny</button>

        <button onClick={generateCloudyOutfit} > ☁️ Cloudy</button>
        <button onClick={generateRainyOutfit} > 🌧️ Rainy </button>
      </div>

      {top && (
        <div>
          <p>{top}</p>
          <p>{bottom}</p>
          <p>{shoe}</p>
        </div>
      )}
    </div>
  );
}