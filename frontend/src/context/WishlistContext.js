import { createContext, useContext, useState, useEffect } from "react";
import { getWishlist, addToWishlist, removeFromWishlist, changeQuantity, addFoodWithQuantity } from "../utils/wishlistCookie";

// Tạo Context
const WishlistContext = createContext();

// Provider (bọc quanh toàn app)
export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // Khi app load, lấy dữ liệu từ cookie
  useEffect(() => {
    setWishlist(getWishlist());
  }, []);

  // Hàm thêm sản phẩm
  const addItem = (product) => {
    addToWishlist(product);
    setWishlist(getWishlist()); // cập nhật lại state
  };

  // Hàm xóa sản phẩm
  const removeItem = (id) => {
    removeFromWishlist(id);
    setWishlist(getWishlist()); // cập nhật lại state
  };

  // Hàm xóa sản phẩm
  const changeQuantityItem = (product, option) => {
    changeQuantity(product, option);
    setWishlist(getWishlist()); // cập nhật lại state
  };

  // Thêm sản phẩm với quantity tự chọn
  const addItemWithQuantity = (product, quantity) => {
    addFoodWithQuantity(product, quantity);
    setWishlist(getWishlist()); // cập nhật lại state
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addItem, removeItem, changeQuantityItem, addItemWithQuantity }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
