import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/Home/Home";
import { LayoutDefault } from "./layouts/LayoutDefault";
import { Error404Page } from "./pages/Error/Error404";
import { MenuPage } from "./pages/Menu/MenuPage";
import { ProductDetailPage } from "./pages/Menu/ProductDetailPage";
import { CartProvider } from "./context/CartContext";
import { CartPage } from "./pages/Order/CartPage";
import { CheckoutPage } from "./pages/Order/CheckoutPage";
import { CategoryPage }from "./pages/Admin/CategoryPage";
import { UserPage } from "./pages/Admin/UserPage";
import { ProductPage } from "./pages/Admin/ProductPage";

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
              <Route path="category" element={<CategoryPage />} />
              <Route path="user" element={<UserPage />} />
              <Route path="product" element={<ProductPage />} />
            </Route>
            <Route path="*" element={<Error404Page />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </>
  );
}

export default App;