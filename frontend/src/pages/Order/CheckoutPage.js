import React, { useEffect, useState } from 'react';
import axios from "axios";

export const CheckoutPage = () => {
  const [provinces, setProvinces] = useState([]);
  const [provinceCode, setProvinceCode] = useState("");
  const [districts, setDistricts] = useState([]);
  const [districtCode, setDistrictCode] = useState("");
  const [wards, setWards] = useState([]);
  const [wardCode, setWardCode] = useState("");

  // Fetch danh sách tỉnh
  useEffect(() => {
    axios.get(`https://provinces.open-api.vn/api/p/`)
      .then(res => setProvinces(res.data))
      .catch(err => console.error("Lỗi tải tỉnh:", err));
  }, []);

  // Fetch danh sách quận theo tỉnh
  useEffect(() => {
    if (!provinceCode) return;
    axios.get(`https://provinces.open-api.vn/api/p/${provinceCode}?depth=2`)
      .then(res => setDistricts(res.data.districts || []))
      .catch(err => console.error("Lỗi tải quận:", err));
  }, [provinceCode]);

  // Fetch danh sách phường theo quận
  useEffect(() => {
    if (!districtCode) return;
    axios.get(`https://provinces.open-api.vn/api/d/${districtCode}?depth=2`)
      .then(res => setWards(res.data.wards || []))
      .catch(err => console.error("Lỗi tải phường:", err));
  }, [districtCode]);

  return (
    <div className="shopping-checkout-section ptb-100">
      <div className="container ml-t-5">
        <div className="row">

          {/* Thông tin cá nhân */}
          <div className="col-lg-4 col-md-6">
            <div className="checkout-form-row">
              <h3 className="heading-medium">Billing Details</h3>
              <div className="form-group">
                <input type="text" className="form-controllar" placeholder="Full Name" />
              </div>
              <div className="form-group">
                <input type="text" className="form-controllar" placeholder="Phone Number" />
              </div>
              <div className="form-group">
                <input type="email" className="form-controllar" placeholder="E-mail" />
              </div>
              <div className="form-group">
                <textarea className="form-controllar" placeholder="Address"></textarea>
              </div>
            </div>
          </div>

          {/* Thông tin vận chuyển */}
          <div className="col-lg-4 col-md-6">
            <div className="checkout-form-row">
              <h3 className="heading-medium">Shipping Details</h3>

              {/* Tỉnh */}
              <div className="form-group">
                <select
                  className="country select-custom"
                  value={provinceCode}
                  onChange={(e) => {
                    setProvinceCode(e.target.value);
                    setDistrictCode("");
                    setWardCode("");
                  }}
                >
                  <option value="">Select Province</option>
                  {provinces.map((province) => (
                    <option key={province.code} value={province.code}>
                      {province.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quận */}
              <div className="form-group">
                <select
                  className="country select-custom"
                  value={districtCode}
                  onChange={(e) => {
                    setDistrictCode(e.target.value);
                    setWardCode("");
                  }}
                  disabled={!provinceCode}
                >
                  <option value="">Select District</option>
                  {districts.map((district) => (
                    <option key={district.code} value={district.code}>
                      {district.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Phường */}
              <div className="form-group">
                <select
                  className="country select-custom"
                  value={wardCode}
                  onChange={(e) => setWardCode(e.target.value)}
                  disabled={!districtCode}
                >
                  <option value="">Select Ward</option>
                  {wards.map((ward) => (
                    <option key={ward.code} value={ward.code}>
                      {ward.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <textarea className="form-controllar" placeholder="Order Note"></textarea>
              </div>
            </div>
          </div>

          {/* Thanh toán */}
          <div className="col-lg-4">
            <div className="checkout-form-row">
              <h3 className="heading-medium">Payment Options</h3>
              <div className="cart-total-area">
                <div className="cart-total-info">
                  <ul className="list">
                    <li className="cart-subtotal"><span>Sub Total</span> <strong>36.00€</strong></li>
                    <li className="order-shipping"><span>Shipping & Handling </span>
                      <strong>14.00€</strong></li>
                    <li className="vat"><span>VAT 12% </span> <strong>10.00€</strong></li>
                  </ul>
                  <h3 className="cart-total-amount"><span>order total</span> <span
                    className="amount">60.00€</span></h3>
                </div>
                <div className="payment-method">
                  <div className="form-group">
                    <input checked="" name="payment-method" id="paypal" type="radio" />
                    <label className="payment-radio" for="paypal">Credit Card</label>
                  </div>
                  <div className="form-group">
                    <input name="payment-method" id="visa" type="radio" />
                    <label className="payment-radio" for="visa">Cash on Delivery</label>
                  </div>
                  <div className="form-group">
                    <input name="payment-method" id="mastercard" type="radio" />
                    <label className="payment-radio" for="mastercard">Paypal</label>
                  </div>
                  <div className="form-group">
                    <input name="payment-method" id="direct-bank" type="radio" />
                    <label className="payment-radio" for="direct-bank">Bank Transfer</label>
                  </div>
                </div>
                <div className="text-center">
                  <button type="submit" className="btn btn-default">Place Order</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};