import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './ShoppingCart.css';

const ShoppingCart = () => {
  return (
    <div className="shopping-page bg-dark text-white">
      <div className="container-fluid shopping-container">
        <div className="row custom-gap">
          <div className="col-lg-8 mb-4">
            <div className="d-flex align-items-center mb-3 continue-shopping text-white-50">
              <i className="fas fa-arrow-left me-2"></i>
              <a href="#" className="text-decoration-none text-white-50">
                Continue Shopping
              </a>
            </div>

            <h1 className="shopping-title text-white mb-4">Shopping Cart</h1>

            <div className="cart-card d-flex align-items-center p-3 mb-3">
              <img
                src="https://via.placeholder.com/80"
                alt="product"
                width="80"
                height="80"
                className="product-img me-3 rounded"
              />

              <div className="d-flex align-items-center w-100">
                <div className="product-info">
                  <div className="product-name">Grilled Chicken Meal</div>
                </div>

                <div className="mx-auto qty-controls d-flex align-items-center">
                  <button className="btn btn-sm qty-btn">-</button>
                  <div className="qty-number">1</div>
                  <button className="btn btn-sm qty-btn">+</button>
                </div>

                <div className="price text-end">$12.00</div>

                <div className="ms-3">
                  <button className="btn btn-link trash-btn text-danger">
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>

            <div>
              <button className="btn clear-btn btn-outline-danger">Clear Cart</button>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="summary-card p-3">
              <h5 className="mb-3">Order Summary</h5>

              <div className="mb-3 d-flex">
                <input className="form-control me-2 discount-input" placeholder="Discount code" />
                <button className="btn btn-sm apply-btn">Apply</button>
              </div>

              <div className="mb-3 form-fields">
                <input className="form-control mb-2" placeholder="Customer Name" />
                <input className="form-control mb-2" placeholder="Street Address" />
                <input className="form-control mb-2" placeholder="Contact Number" />

                <div className="d-flex mb-2">
                  <input className="form-control me-2" placeholder="Expiry Date" />
                  <input className="form-control" placeholder="CVV" />
                </div>

                <input className="form-control mb-2" placeholder="Subtotal: $12.00" readOnly />
                <input className="form-control mb-2" placeholder="Discount: $0.00" readOnly />
              </div>

              <hr className="divider" />

              <div className="d-flex justify-content-between align-items-center mb-3 total-row">
                <div className="total-label">Total</div>
                <div className="total-price">$12.00</div>
              </div>

              <button className="btn place-order-btn w-100">
                <i className="fas fa-shopping-cart me-2"></i>Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
