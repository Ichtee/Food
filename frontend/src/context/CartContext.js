import { createContext, useContext, useState, useEffect } from "react";
import { getCart, addToCart, removeFromCart, changeQuantity, addFoodWithQuantity, removeCart } from "../utils/cartCookie";

// Tạo Context
const CartContext = createContext();

// Provider (bọc quanh toàn app)
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Khi app load, lấy dữ liệu từ cookie
  useEffect(() => {
    setCart(getCart());
  }, []);

  // Hàm thêm sản phẩm
  const addItem = (product) => {
    addToCart(product);
    setCart(getCart()); // cập nhật lại state
  };

  // Hàm xóa sản phẩm
  const removeItem = (id) => {
    removeFromCart(id);
    setCart(getCart()); // cập nhật lại state
  };

  // Hàm xóa giỏ hàng
  const removeItemCart = () => {
    removeCart();
  };

  // Hàm xóa sản phẩm
  const changeQuantityItem = (product, option) => {
    changeQuantity(product, option);
    setCart(getCart()); // cập nhật lại state
  };

  // Thêm sản phẩm với quantity tự chọn
  const addItemWithQuantity = (product, quantity) => {
    addFoodWithQuantity(product, quantity);
    setCart(getCart()); // cập nhật lại state
  };

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, changeQuantityItem, addItemWithQuantity, removeItemCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
