
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Products.css";

function Products() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const categories = [
  "All",
  "T-Shirts",
  "Jeans",
  "Sweatshirts",
  "Shoes",
  "Dresses",
  "Women's Tops",
  "Skirts",
  "Handbags",
  "Women's Shoes",
];
  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sort products by price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low-to-high") {
      return a.price - b.price;
    }

    if (sortOrder === "high-to-low") {
      return b.price - a.price;
    }

    return 0;
  });

  return (
    <main className="products-section">

      {/* Page Heading */}
      <div className="products-heading">
        <span className="products-eyebrow">LOCALMART COLLECTION</span>
        <h1>Find Your Style</h1>
        <p>
          Discover everyday essentials made for your lifestyle.
        </p>
      </div>

      {/* Search */}
      <div className="products-toolbar">
        <div className="products-search">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search your favourite products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className="products-filters">
        <div className="category-buttons">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Results and Sorting */}
      <div className="products-results">
        <div>
          <h2>
            {category === "All" ? "All Products" : category}
          </h2>

          <p>
            Showing {sortedProducts.length}{" "}
            {sortedProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

        <select
          className="products-sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Featured</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      {/* Product Grid */}
      {sortedProducts.length > 0 ? (
        <div className="products-grid">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="products-empty">
          <span>⌕</span>
          <h3>No products found</h3>
          <p>Try another search or choose a different category.</p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

    </main>
  );
}

export default Products;


