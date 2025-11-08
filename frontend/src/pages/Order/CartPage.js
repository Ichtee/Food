import { useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from "react-router-dom";

export const CartPage = () => {

  const { cart, removeItem, changeQuantityItem } = useCart();

  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {

    if (!userId) {
      alert("Please log in to view your Cart");
      navigate("/login");
      return;
    }

  }, []);

  const handleRemoveCart = (food) => {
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

  return (
    <>
      {userId && (
        <div className="shopping-cart-block ptb-100">
          <div className="container">
            {cart.length > 0 ? (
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
                                  <a onClick={() => handleRemoveCart(food)}><span className="icon-cross"></span> remove</a>
                                </li>
                              </ul>
                            </td>
                            <td className="product-price text-center">
                              <span className="amount">{food.price}€</span>
                            </td>
                            <td className="product-quantity text-center">
                              <div className="quantity">
                                <div className="input-spinner product-no text-center" style={{ cursor: "pointer" }}>
                                  <a onClick={() => handleChangeQuantity(food, "-")} className="minus">-</a>
                                  <input type="text" value={food.quantity} />
                                  <a onClick={() => handleChangeQuantity(food, "+")} className="plus">+</a>
                                </div>

                              </div>
                            </td>
                            <td className="product-subtotal text-center">
                              <span className="amount-total">{food.price * food.quantity}€</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <Link to="/checkout">
                    <button type="button" className="btn btn-default">
                      Proceed to checkout
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              <p className='text-center'>Chưa có sản phẩm trong giỏ hàng</p>
            )}

          </div>
        </div>
      )}
    </>
  )
}