
import { useLocation, Link } from "react-router-dom";
import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function OrderSuccess() {
    const location = useLocation();
    const { clearCart } = useContext(CartContext);

    const order = location.state;

    // Clear cart once when a valid order is received
    useEffect(() => {
        if (order) {
            clearCart();
        }
    }, [order, clearCart]);

    // Handle direct access without order information
    if (!order) {
        return (
            <section className="success-section">
                <h2>No order information found.</h2>
                <Link to="/products">Continue Shopping</Link>
            </section>
        );
    }

    const {
        customer,
        cart,
        subtotal,
        delivery,
        grandTotal,
    } = order;

    return (
        <section className="success-section">
            <h1>Order Placed Successfully!</h1>

            <p>
                Thank you for shopping with LocalMart, {customer.name}!
            </p>

            <h2>Delivery Details</h2>

            <p>Name: {customer.name}</p>
            <p>Phone: {customer.phone}</p>
            <p>Address: {customer.address}</p>
            <p>City: {customer.city}</p>
            <p>PIN Code: {customer.pincode}</p>

            <h2>Ordered Products</h2>

            {cart.map((item) => (
                <div key={item.id}>
                    <p>{item.name} × {item.quantity}</p>
                    <p>₹{item.price * item.quantity}</p>
                </div>
            ))}

            <h2>Payment Summary</h2>

            <p>Subtotal: ₹{subtotal}</p>
            <p>Delivery: ₹{delivery}</p>
            <h3>Grand Total: ₹{grandTotal}</h3>

            <Link to="/products">
                <button>Continue Shopping</button>
            </Link>
        </section>
    );
}

export default OrderSuccess;
