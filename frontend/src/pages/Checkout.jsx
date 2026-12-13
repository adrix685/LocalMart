import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
    // Get cart data and addOrder function from CartContext
    const { cart, addOrder } = useContext(CartContext);

    // Navigate to another page
    const navigate = useNavigate();

    // Store delivery form data
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
    });

    // Calculate subtotal
    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const delivery = 50;
    const grandTotal = subtotal + delivery;

    // Update form data when user types
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Validate form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Check empty fields
        if (
            !formData.name.trim() ||
            !formData.phone.trim() ||
            !formData.address.trim() ||
            !formData.city.trim() ||
            !formData.pincode.trim()
        ) {
            alert("Please fill in all fields.");
            return;
        }

        // Validate phone number
        if (!/^\d{10}$/.test(formData.phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        // Validate PIN code
        if (!/^\d{6}$/.test(formData.pincode)) {
            alert("Please enter a valid 6-digit PIN code.");
            return;
        }

        // Check whether cart is empty
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        // Prepare order information
        const orderData = {
            customer: formData,
            cart: cart,
            subtotal: subtotal,
            delivery: delivery,
            grandTotal: grandTotal,
        };

        // Save order in CartContext
        addOrder(orderData);
        console.log("Order saved:", orderData);

        // Navigate to Order Success page
        navigate("/order-success", {
            state: orderData,
        });
    };

    return (
        <section className="checkout-section">
            <h1>Checkout</h1>
            <p>Complete your delivery details.</p>

            {/* Delivery Form */}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                />

                <textarea
                    name="address"
                    placeholder="Full Delivery Address"
                    value={formData.address}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="pincode"
                    placeholder="PIN Code"
                    value={formData.pincode}
                    onChange={handleChange}
                />

                <button type="submit">Place Order</button>
            </form>

            {/* Order Summary */}
            <div className="checkout-summary">
                <h2>Order Summary</h2>

                {cart.map((item) => (
                    <div key={item.id}>
                        <p>
                            {item.name} × {item.quantity}
                        </p>

                        <p>
                            ₹{item.price * item.quantity}
                        </p>
                    </div>
                ))}

                <hr />

                <p>Subtotal: ₹{subtotal}</p>
                <p>Delivery: ₹{delivery}</p>

                <h3>Grand Total: ₹{grandTotal}</h3>
            </div>
        </section>
    );
}

export default Checkout;





