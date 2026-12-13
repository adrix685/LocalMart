
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import { Link } from "react-router-dom";

function Cart() {
    // Get cart data and functions from Context
    const { cart, updateQuantity, removeFromCart } =
        useContext(CartContext);

    const totalPrice = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (
        <section className="cart-section">
            <h1>My Shopping Cart</h1>

            {/* Display cart products */}
            {cart.map((item) => (
                <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />

                    <div>
                        <h3>{item.name}</h3>

                        <p>Price: ₹{item.price}</p>

                        {/* Quantity controls */}
                        <div>
                            <button
                                onClick={() => updateQuantity(item.id, -1)}
                            >
                                -
                            </button>

                            <span>{item.quantity}</span>

                            <button
                                onClick={() => updateQuantity(item.id, 1)}
                            >
                                +
                            </button>
                        </div>

                        {/* Remove product */}
                        <button
                            onClick={() => removeFromCart(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                </div>
            ))}

            {cart.length > 0 && (
                <div className="order-summary">
                    <h2>Order Summary</h2>

                    <p>Subtotal: ₹{totalPrice}</p>

                    <p>Delivery: ₹50</p>

                    <h3>Grand Total: ₹{totalPrice + 50}</h3>

                    <Link to="/checkout">
                        <button>Proceed to Checkout</button>
                    </Link>
                </div>
            )}
        </section>
    );
}

export default Cart;
