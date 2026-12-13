
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <article className="product-card">

      <Link
        to={`/products/${product.id}`}
        className="product-image-link"
      >
        <div className="product-image-wrapper">
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />
          <span className="product-image-label">
            LOCALMART
          </span>
        </div>
      </Link>

      <div className="product-info">

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-card-bottom">
          <h4>₹{product.price}</h4>

          <button
            className="add-cart-button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="view-details-link"
        >
          View Product Details →
        </Link>

      </div>
    </article>
  );
}

export default ProductCard;
