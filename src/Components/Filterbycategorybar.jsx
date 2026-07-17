import React from 'react'
import './Filterbar.css'

const Filterbycategorybar = ({ categories, handleClick }) => {
  return (
    <div className="category-bar">
      {categories.map((cat, index) => (
        <button
          key={index}
          className="category-btn"
          onClick={() => handleClick(cat)}
        >
          {cat === "men's clothing"
            ? "👔 Men's Fashion"
            : cat === "women's clothing"
            ? "👗 Women's Fashion"
            : cat === "jewelery"
            ? "💎 Jewelry"
            : cat === "electronics"
            ? "💻 Electronics"
            : "🛍️ All"}
        </button>
      ))}
    </div>
  )
}

export default Filterbycategorybar