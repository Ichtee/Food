import { useEffect, useState } from "react";
import { SlideFood } from "../Food/SlideFood";

export const ProductDetailPage = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("http://localhost:5000/products");
      const data = await res.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <>
      <div className="food-single-block style-two" style={{ paddingBottom: "200px" }}>
        <div className="single-food-details bg-white-smoke ptb-100">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="single-slider-item">
                  <ul className="food-detail-slide ">
                    <li className="item">
                      <img src="https://thuc-pham-nha-hang.daca.vn/deliciousa/assets/images/foodmenu/single/two/single.png" alt="img" />
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="single-food-content-area">
                  <div className="single-food-header">
                    <h3 className="food-title">Veggie Burger</h3>
                    <div className="food-price">14.<sup>00€</sup></div>
                  </div>
                  <div className="food-item-info">
                    <div className="food-price-and-status">
                      <div className="food-rating">
                        <div className="rating">
                          <span className="yellow icon-star-full"></span>
                          <span className="yellow icon-star-full"></span>
                          <span className="yellow icon-star-full"></span>
                          <span className="yellow icon-star-full"></span>
                          <span className="icon-star-full"></span>
                        </div>
                        <a href="#">4 Reviews</a>
                      </div>
                      <div className="food-status">
                        Available In Stocks
                      </div>
                    </div>
                    <form action="#">
                      <div className="food-detail-bottom">
                        <div className="input-spinner number">
                          <a href="" className="minus">-</a>
                          <input id="food-number" type="text" defaultValue="1" />
                          <a href="" className="plus">+</a>
                        </div>

                        <div className="share-and-whishlist">
                          <a className="add-to-cart" href="#"><span
                            className="fas fa-shopping-cart"></span></a>
                          <a className="add-to-whishlist" href="#"><span
                            className="fas fa-heart"></span></a>
                          <div className="food-share">
                            <div className="share-link">
                              <a href="#"><span className="fas fa-share-alt"></span></a>
                              <ul className="share-list">
                                <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                                <li><a href="#"><i className="fab fa-google-plus-g"></i></a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="single-food-feature-black ptb-100">
          <div className="container ml-b-35">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-food-feature">
                  <div className="icon">
                    <span className="icon-food32"></span>
                  </div>
                  <div className="info">
                    <h3 className="title">Free Shipping</h3>
                    <p>Order over 99.99€</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-food-feature">
                  <div className="icon">
                    <span className="icon-gift3"></span>
                  </div>
                  <div className="info">
                    <h3 className="title">Return Policy</h3>
                    <p>For goods issues</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-food-feature">
                  <div className="icon">
                    <span className="icon-wallet2"></span>
                  </div>
                  <div className="info">
                    <h3 className="title">Secure Payments</h3>
                    <p>100% Secure & Safe</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-food-feature">
                  <div className="icon">
                    <span className="icon-customer-service"></span>
                  </div>
                  <div className="info">
                    <h3 className="title">24/7 Support Help </h3>
                    <p>Deticated Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SlideFood products={products} />
      </div>
    </>
  );
}