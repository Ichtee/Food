import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/Home/Home";
import { LayoutDefault } from "./layouts/LayoutDefault";
import { Error404Page } from "./pages/Error/Error404";
import { MenuPage } from "./pages/Menu/MenuPage";
import { ProductDetailPage } from "./pages/Menu/ProductDetailPage";
import { CartProvider } from "./context/CartContext";
import { CartPage } from "./pages/Order/CartPage";
import { CheckoutPage } from "./pages/Order/CheckoutPage";
import Profile from "./pages/Auth/Profile";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ChangePassword from "./pages/Auth/ChangePassword";
import { AboutPage } from "./pages/About/AboutPage";
import { ContactPage } from "./pages/Contact/ContactPage";

function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<LayoutDefault />}>
              <Route path="/" element={<HomePage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="menu/:id" element={<ProductDetailPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/change-password" element={<ChangePassword />} />

            <Route path="*" element={<Error404Page />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </>
  );
}

export default App;