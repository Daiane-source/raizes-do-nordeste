import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { PointsProvider } from "./contexts/PointsContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LGPDPopup from "./components/LGPDPopup";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderStatus from "./pages/OrderStatus";
import Profile from "./pages/Profile";
import TotemMode from "./pages/TotemMode";

function App() {
  const [isTotemMode, setIsTotemMode] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const totem = urlParams.get("mode") === "totem";
    setIsTotemMode(totem);
  }, []);

  if (isTotemMode) {
    return (
      <AuthProvider>
        <CartProvider>
          <PointsProvider>
            <TotemMode />
          </PointsProvider>
        </CartProvider>
      </AuthProvider>
    );
  }

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <PointsProvider>
            <div className="app">
              <Header />
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route
                    path="/order-status/:orderId"
                    element={<OrderStatus />}
                  />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
              <Footer />
              <LGPDPopup />
            </div>
          </PointsProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
