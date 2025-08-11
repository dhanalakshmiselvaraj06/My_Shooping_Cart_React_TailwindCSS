import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

import Header from "./components/Header";
import ProductList from "./pages/ProductList";
import LandingPage from "./pages/LandingPage";
import PageCart from "./pages/PageCart";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  return (
    <PayPalScriptProvider options={{ "client-id": "YOUR_PAYPAL_CLIENT_ID" }}>
      <Router>
        <Header cartCount={cartCount} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/products"
            element={
              <ProductList
                cartCount={cartCount}
                setCartCount={setCartCount}
                cartItems={cartItems}
                setCartItems={setCartItems}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <PageCart
                cartItems={cartItems}
                setCartItems={setCartItems}
                setCartCount={setCartCount}
              />
            }
          />
        </Routes>
      </Router>
    </PayPalScriptProvider>
  );
}

export default App;
