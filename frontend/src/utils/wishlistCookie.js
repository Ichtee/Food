import Cookies from "js-cookie";

const WISHLIST_KEY = "wishlist";

// Lấy danh sách sản phẩm yêu thích
export const getWishlist = () => {
  const wishlist = Cookies.get(WISHLIST_KEY);
  return wishlist ? JSON.parse(wishlist) : [];
};

// Lưu danh sách yêu thích vào cookie (7 ngày)
export const saveWishlist = (wishlist) => {
  Cookies.set(WISHLIST_KEY, JSON.stringify(wishlist), { expires: 7 }); // lưu 7 ngày
};

// Thêm sản phẩm vào danh sách yêu thích
export const addToWishlist = (product) => {
  const wishlist = getWishlist();
  const exists = wishlist.find((item) => item.id === product.id);
  if (!exists) {
    wishlist.push(product);
    saveWishlist(wishlist);
  }
};

// Xóa sản phẩm khỏi danh sách yêu thích
export const removeFromWishlist = (id) => {
  const wishlist = getWishlist().filter((item) => item.id !== id);
  saveWishlist(wishlist);
};

// Kiểm tra xem sản phẩm đã có trong wishlist chưa
export const isInWishlist = (id) => {
  const wishlist = getWishlist();
  return wishlist.some((item) => item.id === id);
};
