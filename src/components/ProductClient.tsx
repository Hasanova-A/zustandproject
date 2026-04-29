"use client";

import SingleProduct from "./SingleProduct";
import { Product } from "@/types/productType";
import { useMemo, useState } from "react";

const ProductClient = ({ products }: { products: Product[] }) => {

  const maxPrice = useMemo(() => {
    if (products.length === 0) return 0;
    return Math.ceil(Math.max(...products.map(p => p.price)));
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMaxPrice, setSelectedMaxPrice] = useState(maxPrice);

  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category))];
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const categoryMatch =
        selectedCategory === "all" || p.category === selectedCategory;

      const priceMatch = p.price <= selectedMaxPrice;

      return categoryMatch && priceMatch;
    });
  }, [products, selectedCategory, selectedMaxPrice]);

  return (
    <div className="container">
      <div className="row">

        <div className="col-12 col-md-3 mb-4">
  <aside className="shop-filter">
    <div className="filter-block">
      <h4 className="filter-title">
        <span className="filter-arrow">▲</span>
        FILTER BY PRICE
      </h4>

      <input
        type="range"
        min={0}
        max={maxPrice}
        value={selectedMaxPrice}
        onChange={(e) => setSelectedMaxPrice(Number(e.target.value))}
        className="price-range"
      />

      <p className="price-text">
        Price: $0 - ${selectedMaxPrice.toLocaleString("en-US")}
      </p>
    </div>

    <div className="filter-block">
      <h4 className="filter-title">
        <span className="filter-arrow">▲</span>
        CATEGORIES
      </h4>

      <div className="category-list">
        <label className="category-item">
          <input
            type="radio"
            name="category"
            checked={selectedCategory === "all"}
            onChange={() => setSelectedCategory("all")}
          />
          <span>ALL</span>
        </label>

        {categories.map((category) => (
          <label className="category-item" key={category}>
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category}
              onChange={() => setSelectedCategory(category)}
            />
            <span>{category}</span>
          </label>
        ))}
      </div>
    </div>
  </aside>
</div>

        <div className="col-12 col-md-9">
          <div className="row">
            {filteredProducts.map(item => (
              <SingleProduct key={item.id} {...item} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductClient;