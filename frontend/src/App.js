import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/Home/Home";
import { LayoutDefault } from "./layouts/LayoutDefault";
import { Error404Page } from "./pages/Error/Error404";
import { MenuPage } from "./pages/Menu/MenuPage";
import { ProductDetailPage } from "./pages/Menu/ProductDetailPage";
import { WishlistProvider } from "./context/WishlistContext";
import { CartPage } from "./pages/Order/CartPage";
import { CheckoutPage } from "./pages/Order/CheckoutPage";

function App() {
  return (
    <>
      <WishlistProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<LayoutDefault />}>
              <Route path="/" element={<HomePage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="menu/:id" element={<ProductDetailPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
            </Route>
            <Route path="*" element={<Error404Page />} />
          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </>
  );
}

export default App;