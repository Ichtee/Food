import React, { useEffect, useState } from 'react';
import axios from "axios";
import QRCode from "react-qr-code";
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

export const CheckoutPage = () => {
  const { cart, removeItemCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    note: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {

    if (!userId) {
      alert("Please log in to checkout");
      navigate("/login");
      return;
    }

  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async () => {
    if (!formData.fullName || !formData.phone || !formData.address || !formData.note) {
      alert("Thiếu thông tin đơn hàng cần thiết!");
      return;
    }

    const selectedPayment = paymentMethod;

    const res = await axios.get("http://localhost:5000/orders");
    const orderId = `o${res.data.length + 1}`;

    const newOrder = {
      id: orderId,
      user_id: userId,
      userInfo: {
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        note: formData.note,
      },
      products: cart.map(item => ({
        product_id: item.id,
        price: item.price,
        stock: item.quantity
      })),
      totalAmount: total + 14 + 10,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    try {
      await axios.post("http://localhost:5000/orders", newOrder);

      if (selectedPayment === "vnpay") {
        alert("Đơn hàng của bạn đã được tiếp nhận và đang xử lý.");
      } else {
        alert("Đặt hàng thành công! Thanh toán khi nhận hàng (COD).");
      }

      removeItemCart();

      window.location.href = "/";

    } catch (err) {
      console.error("Lỗi khi lưu đơn hàng:", err);
      alert("Không thể lưu đơn hàng. Vui lòng thử lại!");
    }
  };

  return (
    <>
      {userId && (
        <>
          {total === 0 ? (
            <p className='text-center' style={{ paddingTop: "100px" }}>Chưa có đơn hàng để thanh toán</p>
          ) : (
            <>
              <div className="shopping-cart-block" style={{ paddingTop: "100px" }}>
                <div className="container">
                  <div className="row">
                    <div className="col-12">
                      <div className="table-responsive">
                        <table className="shop-table table">
                          <thead>
                            <tr>
                              <th colSpan="2" className="product-name">Product</th>
                              <th className="product-price text-center">Price</th>
                              <th className="product-quantity text-center">Quantity</th>
                              <th className="product-total text-center">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {cart.map((food) => (
                              <tr className="shoping-cart-item" key={food.id}>
                                <td className="product-thumbnail">
                                  <img
                                    src={food.image}
                                    style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "10px" }}
                                    alt={food.name}
                                  />
                                </td>
                                <td className="product-info">
                                  <h2>{food.name}</h2>
                                  <p>{food.description}</p>
                                </td>
                                <td className="product-price text-center">
                                  <span className="amount">${food.price}</span>
                                </td>
                                <td className="product-quantity text-center">
                                  <div className="quantity">{food.quantity}</div>
                                </td>
                                <td className="product-subtotal text-center">
                                  <span className="amount-total">${food.price * food.quantity}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="shopping-checkout-section ptb-100">
                <div className="container ml-t-5">
                  <div className="row">
                    {/* Thông tin cá nhân */}
                    <div className="col-lg-4 col-md-6">
                      <div className="checkout-form-row">
                        <h3 className="heading-medium">Billing Details</h3>
                        <div className="form-group">
                          <input type="text" className="form-controllar" name="fullName" placeholder="Full Name" defaultValue={formData.fullName} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                          <input type="number" className="form-controllar" name="phone" placeholder="Phone Number" defaultValue={formData.phone} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                          <textarea className="form-controllar" name="address" placeholder="Address" defaultValue={formData.address} onChange={handleChange}></textarea>
                        </div>
                        <div className="form-group">
                          <textarea className="form-controllar" name="note" placeholder="Order Note" defaultValue={formData.note} onChange={handleChange}></textarea>
                        </div>
                      </div>
                    </div>

                    {/* Thanh toán */}
                    <div className="col-lg-8">
                      <div className="checkout-form-row">
                        <div className="cart-total-area" style={{ backgroundColor: "white" }}>
                          <div className="cart-total-info">
                            <ul className="list">
                              <li className="cart-subtotal"><span>Sub Total</span> <strong>{total}€</strong></li>
                              <li className="order-shipping"><span>Shipping & Handling </span> <strong>14€</strong>
                              </li>
                              <li className="vat"><span>VAT 12% </span> <strong>10€</strong></li>
                            </ul>
                            <h3 className="cart-total-amount">
                              <span>order total</span>
                              <span className="amount">{total + 14 + 10}€</span>
                            </h3>
                          </div>
                          <div className="payment-method">
                            <div className="form-group">
                              <input name="payment-method" id="cod" type="radio" checked={paymentMethod === "cod"}
                                onChange={() => setPaymentMethod("cod")} />
                              <label className="payment-radio" htmlFor="cod">Cash on Delivery</label>
                            </div>
                            <div className="form-group">
                              <input name="payment-method" id="vnpay" type="radio" checked={paymentMethod === "vnpay"}
                                onChange={() => setPaymentMethod("vnpay")} />
                              <label className="payment-radio" htmlFor="vnpay">VNPay QR</label>
                            </div>
                          </div>

                          {paymentMethod === "vnpay" && (
                            <div className="text-center my-4">
                              <h5>Scan code to pay VNPay</h5>
                              <div
                                style={{
                                  background: "white",
                                  padding: "16px",
                                  display: "inline-block",
                                  borderRadius: "8px",
                                  boxShadow: "0 0 5px rgba(0,0,0,0.1)"
                                }}
                              >
                                <QRCode
                                  value={`VNPay Demo | Tên: ${formData.fullName} | Tổng: ${total + 14 + 10
                                    } VND`}
                                  size={200}
                                />
                              </div>
                            </div>
                          )}

                          <div className="text-center">
                            <button type="button" className="btn btn-default" onClick={handleCheckout}>
                              Checkout
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
};