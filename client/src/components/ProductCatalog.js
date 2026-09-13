import React, { useState } from 'react';
import './ProductCatalog.css';

const ProductCatalog = () => {
  const [filter, setFilter] = useState('all');

  const products = [
    {
      id: 1,
      name: 'Forex Signal Pro',
      type: 'signal',
      price: 99,
      rating: 4.8,
      reviews: 245,
      winRate: 78,
      roi: 12.5,
    },
    {
      id: 2,
      name: 'RSI Advanced Indicator',
      type: 'indicator',
      price: 49,
      rating: 4.7,
      reviews: 182,
      description: 'Multi-timeframe RSI with alerts',
    },
    {
      id: 3,
      name: 'Crypto Trading Strategy',
      type: 'strategy',
      price: 199,
      rating: 4.9,
      reviews: 318,
      roi: 25.3,
      maxDrawdown: 8.2,
    },
    {
      id: 4,
      name: 'Swing Trade Signals',
      type: 'signal',
      price: 79,
      rating: 4.6,
      reviews: 156,
      winRate: 72,
    },
    {
      id: 5,
      name: 'MACD PRO Bundle',
      type: 'indicator',
      price: 69,
      rating: 4.7,
      reviews: 201,
    },
    {
      id: 6,
      name: 'Scalping Strategy Elite',
      type: 'strategy',
      price: 249,
      rating: 4.8,
      reviews: 267,
      roi: 18.7,
    },
  ];

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.type === filter);

  return (
    <section className="product-catalog" id="signals">
      <div className="container">
        <h2 className="section-title">Our Products</h2>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Products
          </button>
          <button
            className={`filter-btn ${filter === 'signal' ? 'active' : ''}`}
            onClick={() => setFilter('signal')}
          >
            Trading Signals
          </button>
          <button
            className={`filter-btn ${filter === 'indicator' ? 'active' : ''}`}
            onClick={() => setFilter('indicator')}
          >
            Indicators
          </button>
          <button
            className={`filter-btn ${filter === 'strategy' ? 'active' : ''}`}
            onClick={() => setFilter('strategy')}
          >
            Strategies
          </button>
        </div>
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <h3>{product.name}</h3>
                <span className="product-type">{product.type}</span>
              </div>
              <div className="product-rating">
                <span className="stars">★ {product.rating}</span>
                <span className="reviews">({product.reviews} reviews)</span>
              </div>
              {product.winRate && <p className="stat">Win Rate: {product.winRate}%</p>}
              {product.roi && <p className="stat">ROI: {product.roi}%</p>}
              {product.maxDrawdown && <p className="stat">Max Drawdown: {product.maxDrawdown}%</p>}
              <div className="product-footer">
                <span className="price">${product.price}</span>
                <button className="btn btn-primary">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;
