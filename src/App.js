import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Deals from "./components/Deals";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Wishlist from "./components/Wishlist";
import Account from "./components/Account";
import ProductDetails from "./components/ProductDetails";

// Home Page Layout
function Home() {
  return (
    <>
      <Hero />
      <Deals />
      <Categories />
    </>
  );
}




function App() {
  
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);
  const [wishlist, setWishlist] = useState(() => {
  const savedWishlist = localStorage.getItem("wishlist");
  return savedWishlist ? JSON.parse(savedWishlist) : [];
});

useEffect(() => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);

  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);
  };

  const removeFromWishlist = (index) => {
    setWishlist(wishlist.filter((_, i) => i !== index));
  };

  const addToCart = (product) => {
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    setCart(
      cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
};
  const removeFromCart = (id) => {
  const existingItem = cart.find(item => item.id === id);

  if (existingItem.quantity > 1) {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  } else {
    setCart(cart.filter(item => item.id !== id));
  }
};
const cartItemsCount = cart.reduce(
  (total, item) => total + item.quantity,
  0
);
  return (
    <Router>
      <Navbar cartCount={cartItemsCount} wishlistCount={wishlist.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
  path="/product/:id"
  element={
    <ProductDetails
      addToCart={addToCart}
      addToWishlist={addToWishlist}
    />
  }
/>

        <Route
          path="/products"
          element={
            <Products
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
  cart={cart}
  removeFromCart={removeFromCart}
  addToCart={addToCart}
/>
          }
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route path="/account" element={<Account />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;