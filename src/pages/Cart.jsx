import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, clearCart } from "../redux/cartslice";
import "/styles/Cart.css";

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get courses from Redux cart
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Remove one course
  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  // Calculate total
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  // Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Checkout started successfully!");

    navigate("/contact");
  };

  // Clear entire cart
  const handleClearCart = () => {
    if (cartItems.length === 0) {
      return;
    }

    dispatch(clearCart());
  };

  return (
    <div className="cart-page">

      {/* Hero Section */}
      <section className="cart-hero">

        <span>
          🛒 Your Learning Cart
        </span>

        <h1>
          My Cart
        </h1>

        <p>
          Review your selected courses and continue your
          learning journey.
        </p>

      </section>

      {/* Cart Content */}
      <section className="cart-container">

        {/* Cart Items */}
        <div className="cart-items">

          <h2>
            Selected Courses ({cartItems.length})
          </h2>

          {cartItems.length === 0 ? (

            <div className="empty-cart">

              <div className="empty-cart-icon">
                🛒
              </div>

              <h2>
                Your cart is empty
              </h2>

              <p>
                Explore our courses and add courses to
                your learning cart.
              </p>

              <Link
                to="/courses"
                className="explore-btn"
              >
                Explore Courses →
              </Link>

            </div>

          ) : (

            <div className="cart-list">

              {cartItems.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                  {/* Course Icon */}
                  <div className="course-icon">
                    {item.icon || "🎓"}
                  </div>

                  {/* Course Details */}
                  <div className="course-details">

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      Category:{" "}
                      <strong>
                        {item.category}
                      </strong>
                    </p>

                    <h4>
                      ₹{item.price}
                    </h4>

                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() =>
                      handleRemove(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Order Summary */}
        {cartItems.length > 0 && (

          <div className="cart-summary">

            <h2>
              Order Summary
            </h2>

            <div className="summary-row">
              <span>
                Courses
              </span>

              <span>
                {cartItems.length}
              </span>
            </div>

            <div className="summary-row">
              <span>
                Subtotal
              </span>

              <span>
                ₹{totalAmount}
              </span>
            </div>

            <div className="summary-row">
              <span>
                Discount
              </span>

              <span>
                ₹0
              </span>
            </div>

            <hr />

            <div className="total-row">
              <span>
                Total
              </span>

              <span>
                ₹{totalAmount}
              </span>
            </div>

            {/* Checkout */}
            <button
              type="button"
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout →
            </button>

            {/* Clear Cart */}
            <button
              type="button"
              className="clear-cart-btn"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>

            {/* Continue Shopping */}
            <Link
              to="/courses"
              className="continue-shopping"
            >
              ← Continue Shopping
            </Link>

          </div>

        )}

      </section>

    </div>
  );
}

export default Cart;


