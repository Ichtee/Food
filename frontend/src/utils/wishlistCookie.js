import Cookies from "js-cookie";

const WISHLIST_KEY = "wishlist";

// Lấy danh sách sản phẩm yêu thích
export const getWishlist = () => {
  const wishlist = Cookies.get(WISHLIST_KEY);
  return wishlist ? JSON.parse(wishlist) : [];
};

// Lưu danh sách yêu thích vào cookie (1 ngày)
export const saveWishlist = (wishlist) => {
  Cookies.set(WISHLIST_KEY, JSON.stringify(wishlist), { expires: 1 }); // lưu 1 ngày
};

// Thêm sản phẩm vào danh sách yêu thích
export const addToWishlist = (product) => {
  const wishlist = getWishlist();
  const exists = wishlist.find((item) => item.id === product.id);
  if (exists) {
    // Nếu đã tồn tại → tăng số lượng
    exists.quantity = (exists.quantity || 1) + 1;
  } else {
    // Nếu chưa có → thêm mới với quantity = 1
    wishlist.push({ ...product, quantity: 1 });
  }

  saveWishlist(wishlist);
};

// Sửa quantity sản phẩm
export const addFoodWithQuantity = (product, quantity) => {
  const wishlist = getWishlist();
  const exists = wishlist.find((item) => item.id === product.id);

  if (exists) {
    exists.quantity = exists.quantity + quantity;
  } else {
    wishlist.push({ ...product, quantity: quantity || 1 });
  }
  saveWishlist(wishlist);
};

// Sửa quantity sản phẩm
export const changeQuantity = (product, option) => {
  const wishlist = getWishlist();
  const exists = wishlist.find((item) => item.id === product.id);

  if (exists) {
    if (option === "+") {
      exists.quantity = (exists.quantity || 1) + 1;
    }
    else if (option === "-") {
      exists.quantity = (exists.quantity || 1) - 1;
    }
  }

  saveWishlist(wishlist);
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
