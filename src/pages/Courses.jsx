import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addItem } from "../redux/cartslice";
import courses from "../data/courses";
import "/styles/Courses.css";

function Courses() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Add course to cart
  const handleAddToCart = (course) => {
    const alreadyAdded = cartItems.some(
      (item) => item.id === course.id
    );

    if (alreadyAdded) {
      alert("Course is already in your cart!");
      return;
    }

    dispatch(addItem(course));

    alert(`${course.name} added to your cart!`);
  };

  // Go to Cart
  const handleGoToCart = () => {
    navigate("/cart");
  };

  return (
    <div className="courses-page">

      {/* ================= HERO ================= */}
      <section className="courses-hero">

        <span className="courses-badge">
          🎓 Education IMS
        </span>

        <h1>
          Explore Our <span>Courses</span>
        </h1>

        <p>
          Build your knowledge and career with practical,
          industry-focused courses.
        </p>

        <button
          type="button"
          className="view-cart-btn"
          onClick={handleGoToCart}
        >
          🛒 View Cart ({cartItems.length})
        </button>

      </section>

      {/* ================= COURSES ================= */}
      <section className="courses-container">

        <div className="courses-heading">

          <h2>
            Available Courses
          </h2>

          <p>
            Choose a course and start your learning journey.
            More AI and future-focused courses will be added soon.
          </p>

        </div>

        <div className="courses-grid">

          {courses.map((course) => {

            const isAdded = cartItems.some(
              (item) => item.id === course.id
            );

            return (
              <div
                className="course-card"
                key={course.id}
              >

                {/* Course Icon */}
                <div className="course-icon">
                  {course.icon}
                </div>

                {/* Category */}
                <span className="course-category">
                  {course.category}
                </span>

                {/* Course Name */}
                <h3>
                  {course.name}
                </h3>

                {/* Description */}
                <p>
                  {course.description}
                </p>

                {/* Price + Cart */}
                <div className="course-bottom">

                  <h4>
                    ₹{course.price}
                  </h4>

                  <button
                    type="button"
                    className={
                      isAdded
                        ? "added-cart-btn"
                        : "add-cart-btn"
                    }
                    onClick={() =>
                      handleAddToCart(course)
                    }
                    disabled={isAdded}
                  >
                    {isAdded
                      ? "✓ Added to Cart"
                      : "🛒 Add to Cart"}
                  </button>

                </div>

              </div>
            );
          })}

        </div>

      </section>

      {/* ================= FUTURE COURSES ================= */}
      <section className="future-courses">

        <div className="future-icon">
          🚀
        </div>

        <h2>
          More Courses Coming Soon
        </h2>

        <p>
          AI, Generative AI, Cloud Computing, Data Science,
          DevOps and other future-focused courses will be
          added to Education IMS.
        </p>

      </section>

    </div>
  );
}

export default Courses;