// src/App.jsx
import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import ContactPage from "./Pages/ContactPage/ContactPage";
import AboutPage from "./Pages/AboutPage/AboutPage";
import Menu from "./Pages/Menu/Menu";
import Cart from "./Pages/Cart/Cart";
import SignUp from "./Components/SignUp/SignUp";
import { CartProvider } from "./Contexts/CartContext.jsx";
import PrivateRoute from "./Components/PrivateRoute/PrivateRoute.jsx";
import VerifyPaymentPage from "./Pages/VerifyPaymentPage/VerifyPaymentPage.jsx";
import CheckOutPage from "./Pages/CheckOutPage/CheckOutPage.jsx";
import MyOrderPage from "./Pages/MyOrderPage/MyOrderPage.jsx";

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/menu" element={<Menu />} />

        <Route path="/login" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />

        {/* PAYMENT VERIFICATION */}
        <Route path="/myorder/verify" element={<VerifyPaymentPage />} />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <CheckOutPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/myorder"
          element={
            <PrivateRoute>
              <MyOrderPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </CartProvider>
  );
}

export default App;
