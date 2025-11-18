import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Nav() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const updateCounts = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const totalCartItems = cart.reduce(
      (acc, item) => acc + (item.quantity || 1),
      0
    );
    setCartCount(totalCartItems);
    setWishlistCount(wishlist.length);
  };

  useEffect(() => {
    // load pertama kali
    updateCounts();

    // fungsi listener
    const handleCartUpdate = () => updateCounts();
    const handleWishlistUpdate = () => updateCounts();
    const handleStorageChange = (e) => {
      if (e.key === "cart" || e.key === "wishlist") {
        updateCounts();
      }
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    window.addEventListener("wishlistUpdated", handleWishlistUpdate);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
      window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <>
      <div className="nav w-100 fixed-top bg-white shadow-sm">
        <nav className="navbar navbar-expand-lg py-3 justify-content-between align-items-center w-100 nav-wrapper">
          {/* Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Mobile logo */}
          <Link to="/" className="navbar-brand mx-auto order-0 d-lg-none d-flex">
            <h2 className="m-0 fw-bold" style={{ letterSpacing: "2px" }}>
              SKINBEAUTY
            </h2>
          </Link>

          {/* Mobile icon */}
          <ul className="d-lg-none d-flex align-items-center gap-3">
            <li className="nav-item">
              <i className="bi bi-search fs-5 text-dark"></i>
            </li>
            <li className="nav-item">
              <i
                className="bi bi-person fs-5 text-dark"
                data-bs-toggle="modal"
                data-bs-target="#signupModal"
              ></i>
            </li>
            <li className="nav-item position-relative">
              <Link to="/wishlist">
                <i className="bi bi-heart fs-5 text-dark"></i>
                <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill bg-dark text-white px-2">
                  {wishlistCount}
                </span>
              </Link>
            </li>
            <li className="nav-item position-relative">
              <Link to="/cart">
                <i className="bi bi-bag fs-5 text-dark"></i>
                <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill bg-dark text-white px-2">
                  {cartCount}
                </span>
              </Link>
            </li>
          </ul>

          {/* Main Nav */}
          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarNav"
          >
            <ul className="navbar-nav nav-menu align-items-center gap-4">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/shop" className="nav-link">
                  Shop
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/stores" className="nav-link">
                  Store
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contacts" className="nav-link">
                  Contact
                </Link>
              </li>
            </ul>

            {/* Center logo */}
            <Link
              to="/"
              className="navbar-brand order-0 d-none d-lg-flex"
            >
              <h3 className="m-0 fw-bold" style={{ letterSpacing: "2px" }}>
                SKINBEAUTY
              </h3>
            </Link>

            {/* Right icons */}
            <ul className="navbar-nav d-none d-lg-flex align-items-center gap-4">
              <li className="nav-item">
                <i className="bi bi-search fs-5 text-dark"></i>
              </li>
              <li className="nav-item">
                <i
                  className="bi bi-person fs-5 text-dark"
                  data-bs-toggle="modal"
                  data-bs-target="#signupModal"
                ></i>
              </li>
              <li className="nav-item position-relative">
                <Link to="/wishlist">
                  <i className="bi bi-heart fs-5 text-dark"></i>
                  <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill bg-dark text-white px-2">
                    {wishlistCount}
                  </span>
                </Link>
              </li>
              <li className="nav-item position-relative">
                <Link to="/cart">
                  <i className="bi bi-bag fs-5 text-dark"></i>
                  <span className="position-absolute top-0 start-100 translate-middle cart-qount rounded-pill bg-dark text-white px-2">
                    {cartCount}
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Nav;