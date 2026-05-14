import React from 'react';
import { categories } from '../data/products';

export default function CategoryFilter({ activeCategory, setActiveCategory }) {
  return (
    <div className="d-flex flex-wrap gap-3 justify-content-center mb-5">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setActiveCategory(cat.id)}
          className={`cat-pill px-5 py-3 rounded-pill fw-bold border-0 ${
            activeCategory === cat.id ? 'active' : ''
          }`}
        >
          <span className="me-2">{cat.icon}</span>
          {cat.name}
        </button>
      ))}
    </div>
  );
}