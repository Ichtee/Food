import Cookies from "js-cookie";

const CART_KEY = "cart";

// Lấy danh sách sản phẩm yêu thích
export const getCart = () => {
  const cart = Cookies.get(CART_KEY);
  return cart ? JSON.parse(cart) : [];
};

// Lưu danh sách yêu thích vào cookie (1 ngày)
export const saveCart = (cart) => {
  Cookies.set(CART_KEY, JSON.stringify(cart), { expires: 1 }); // lưu 1 ngày
};

// Thêm sản phẩm vào danh sách yêu thích
export const addToCart = (product) => {
  const cart = getCart();
  const exists = cart.find((item) => item.id === product.id);
  if (exists) {
    // Nếu đã tồn tại → tăng số lượng
    exists.quantity = (exists.quantity || 1) + 1;
  } else {
    // Nếu chưa có → thêm mới với quantity = 1
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
};

// Sửa quantity sản phẩm
export const addFoodWithQuantity = (product, quantity) => {
  const cart = getCart();
  const exists = cart.find((item) => item.id === product.id);

  if (exists) {
    exists.quantity = exists.quantity + quantity;
  } else {
    cart.push({ ...product, quantity: quantity || 1 });
  }
  saveCart(cart);
};

// Sửa quantity sản phẩm
export const changeQuantity = (product, option) => {
  const cart = getCart();
  const exists = cart.find((item) => item.id === product.id);

  if (exists) {
    if (option === "+") {
      exists.quantity = (exists.quantity || 1) + 1;
    }
    else if (option === "-") {
      exists.quantity = (exists.quantity || 1) - 1;
    }
  }

  saveCart(cart);
};

// Xóa sản phẩm khỏi danh sách yêu thích
export const removeFromCart = (id) => {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
};

// Xóa giỏ hàng khi thanh toán
export const removeCart = () => {
  Cookies.remove(CART_KEY);
};