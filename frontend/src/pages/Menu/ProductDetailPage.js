import { useEffect, useState } from "react";
import { SlideFood } from "../Food/SlideFood";
import { useParams } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";

export const ProductDetailPage = () => {

  const [products, setProducts] = useState([]);
  const [productDetail, setProductDetail] = useState([]);
  const productId = useParams().id;

  const { addItemWithQuantity } = useWishlist();
  const [quantity, setQuantity] = useState("1");

  useEffect(() => {
    const fetchProductDetail = async () => {
      const res = await fetch(`http://localhost:5000/products?id=${productId}`);
      const data = await res.json();
      setProductDetail(data[0]);
    };
    fetchProductDetail();
  }, [productId]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("http://localhost:5000/products");
      const data = await res.json();
      // Lọc bỏ sản phẩm hiện tại
      const filteredData = data.filter((food) => food.id !== productId && food.categoryId === productDetail.categoryId);

      setProducts(filteredData);
    };
    fetchProducts();
  }, [productId, productDetail]);

  const handleChangeQuantity = (option) => {
    if (option === "+") {
      setQuantity(parseInt(quantity) + 1);
    }
    else if (option === "-") {
      if (parseInt(quantity) > 1) {
        setQuantity(parseInt(quantity) - 1);
      }
    }
  }

  const handleAddFoodWithQuantity = () => {
    addItemWithQuantity(productDetail, parseInt(quantity));
    alert("Thêm vào giỏ hàng thành công");
  }

  return (
    <>
      <div className="food-single-block style-two" style={{ overflowX: "hidden" }}>
        <div className="single-food-details bg-white-smoke ptb-100">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="single-slider-item">
                  <ul className="food-detail-slide ">
                    <li className="item">
                      <img src={productDetail.image} alt="img" style={{ borderRadius: "10px", width: "500px", height: "500px", objectFit: "contain" }} />
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="single-food-content-area">
                  <div className="single-food-header">
                    <h3 className="food-title">{productDetail.name}</h3>
                    <div className="food-price">{productDetail.price}</div>
                  </div>
                  <p>{productDetail.description}</p>
                  <div className="food-item-info">
                    <div className="food-price-and-status">
                      <div className="food-status">
                        {productDetail.stock} Available In Stocks
                      </div>
                    </div>
                    <form action="#">
                      <div className="food-detail-bottom">
                        <div className="input-spinner number" style={{ cursor: "pointer" }}>
                          <a onClick={() => handleChangeQuantity("-")} className="minus">-</a>
                          <input id="food-number" type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                          <a onClick={() => handleChangeQuantity("+")} className="plus">+</a>
                        </div>

                        <div className="share-and-whishlist" style={{ cursor: "pointer" }}>
                          <a className="add-to-cart" onClick={handleAddFoodWithQuantity}><span
                            className="fas fa-shopping-cart"></span></a>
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
        <div className="row">
          <div className="col-12">
            <div className="section-title section-default text-center">
              <h2 className="title-main">May You Like Also <span>Products</span></h2>
            </div>
          </div>
        </div>
        <SlideFood products={products} />
      </div>
    </>
  );
}