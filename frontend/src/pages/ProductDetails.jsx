
import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {

  // Get product ID from URL
  const { id } = useParams();

  // Find the selected product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid product ID
  if (!product) {
    return <h2>Product not found!</h2>;
  }

  return (
    <section className="product-details">

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="details-info">

        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h2>₹{product.price}</h2>

        <p>Category: {product.category}</p>

        <button>Add to Cart</button>

      </div>

    </section>
  );
}

export default ProductDetails;
