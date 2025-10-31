import React, { useEffect, useState } from 'react'
import { useWishlist } from '../../context/WishlistContext';
import { Link } from "react-router-dom";

export const CartPage = () => {

  const { wishlist, removeItem, changeQuantityItem } = useWishlist();

  const handleRemoveWishlist = (food) => {
    removeItem(food.id);
    alert(`Đã xoá "${food.name}" khỏi giỏ hàng`);
  };

  const handleChangeQuantity = (food, option) => {
    if (option === "-" && food.quantity === 1) {
      removeItem(food.id);
    } else {
      changeQuantityItem(food, option);
    }
  }

  const total = wishlist.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div className="shopping-cart-block ptb-100">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="table-responsive">
                <table className="shop-table table">
                  <thead>
                    <tr>
                      <th colSpan="2" className="product-name">Product</th>
                      <th className="product-price">Price</th>
                      <th className="product-quantity">Quantity</th>
                      <th className="product-total">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wishlist.map((food) => (
                      <tr className="shoping-cart-item" key={food.id}>
                        <td className="product-thumbnail">
                          <a href="#"><img src={food.image} style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "10px" }}
                            alt="Adventure" /></a>
                        </td>
                        <td className="product-info">
                          <h2><a href="">{food.name}</a></h2>
                          <p>{food.description}</p>
                          <ul className="list tools" style={{ cursor: "pointer" }}>
                            <li>
                              <a href={`/menu/${food.id}`} style={{ cursor: "pointer" }}><span className="icon-eye"></span> view</a>
                            </li>
                            <li>
                              <a onClick={() => handleRemoveWishlist(food)}><span className="icon-cross"></span> remove</a>
                            </li>
                          </ul>
                        </td>
                        <td className="product-price">
                          <span className="amount">{food.price}€</span>
                        </td>
                        <td className="product-quantity">
                          <div className="quantity">
                            <div className="input-spinner product-no" style={{ cursor: "pointer" }}>
                              <a onClick={() => handleChangeQuantity(food, "-")} className="minus">-</a>
                              <input type="text" value={food.quantity} />
                              <a onClick={() => handleChangeQuantity(food, "+")} className="plus">+</a>
                            </div>

                          </div>
                        </td>
                        <td className="product-subtotal">
                          <span className="amount-total">{food.price * food.quantity}€</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="row pd-t-50">
            <div className="col-lg-7"></div>
            <div className="col-lg-5">
              <div className="cart-total-area">
                <div className="cart-total-info">
                  <ul className="list">
                    <li className="cart-subtotal"><span>Sub Total</span> <strong>{total}€</strong></li>
                    <li className="order-shipping"><span>Shipping & Handling </span> <strong>14€</strong>
                    </li>
                    <li className="vat"><span>VAT 12% </span> <strong>10€</strong></li>
                  </ul>
                  <h3 className="cart-total-amount"><span>order total</span> <span
                    className="amount">{total + 14 + 10}€</span></h3>
                </div>
                <div className="text-center">
                  <Link to="/checkout">
                    <button type="button" className="btn btn-default">
                      PROCEED TO CHECKOUT
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}