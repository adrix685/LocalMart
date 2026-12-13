
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function OrderHistory() {
    // Get saved orders from CartContext
    const { orders } = useContext(CartContext);

    return (
        <section className="order-history">
            <h1>My Orders</h1>

            {/* Check whether orders exist */}
            {orders.length === 0 ? (
                <p>You haven't placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div key={order.id} className="order-card">
                        <h3>Order ID: {order.id}</h3>

                        <p>Date: {order.date}</p>
                        <p>Status: {order.status}</p>

                        <h4>Customer Details</h4>
                        <p>Name: {order.customer.name}</p>
                        <p>Phone: {order.customer.phone}</p>
                        <p>Address: {order.customer.address}</p>

                        <h4>Ordered Products</h4>

                        {order.cart.map((item) => (
                            <p key={item.id}>
                                {item.name} × {item.quantity}
                                {" — "}₹{item.price * item.quantity}
                            </p>
                        ))}

                        <h3>Grand Total: ₹{order.grandTotal}</h3>
                    </div>
                ))
            )}
        </section>
    );
}

export default OrderHistory;
