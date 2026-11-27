import React from "react";
import "./App.css";

function ProductCard({ image, title, description }) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="product-list">
        <ProductCard
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
          title="Laptop"
          description="A laptop for study, work and entertainment."
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
          title="Headphones"
          description="Enjoy music with comfortable headphones."
        />

        <ProductCard
          image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
          title="Smartphone"
          description="A smartphone for communication and daily use."
        />
      </div>
    </div>
  );
}

export default App;