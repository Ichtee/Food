import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OwlCarousel from "react-owl-carousel";

export const MenuPage = () => {
  const options = {
    loop: true,
    margin: 30,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 5000,
    smartSpeed: 700,
    responsive: {
      0: { items: 1 },
      576: { items: 2 },
      992: { items: 3 },
    },
  };

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("http://localhost:5000/categories");
      const data = await res.json();
      setCategories(data);
      if (data.length > 0) {
        setActiveCategory(data[0].id);
        fetchProducts(data[0].id);
      }
    };
    fetchCategories();
  }, []);

  const fetchProducts = async (categoryId) => {
    const res = await fetch(`http://localhost:5000/products?categoryId=${categoryId}`);
    const data = await res.json();
    setProducts(data);
  };

  const handleClick = (category) => {
    if (category.id === activeCategory) return; // không refetch nếu click lại
    setActiveCategory(category.id);
    fetchProducts(category.id);
  };

  return (
    <div className="food-menu-block style-one home-foodmenu-nine ptb-100">
      <div className="container">
        {/* Category */}
        <div className="row">
          <div className="col-12">
            <div className="filter-foodmenu-tab">
              <ul className="nav nav-tabs" role="tablist">
                {categories.map((item) => (
                  <li key={item.id}>
                    <a
                      data-toggle="tab"
                      role="tab"
                      style={{
                        cursor: "pointer",
                        color: activeCategory === item.id ? "#ff6600" : "#333",
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick(item);
                      }}
                    >
                      <span className={item.image} style={{ marginRight: "8px" }}></span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Product */}
        <div className="row">
          <div className="col-12">
            <div className="tab-content filter-foodmenu-tab-content">
              <div
                className="tab-pane fade active show"
                id="foodmenu1"
                role="tabpanel"
                data-animate="hg-fadeInUp"
              >
                <div className="row">
                  {products.length > 0 ? (
                    products.map((product) => (
                      <div class="col-lg-4 col-md-6" key={product.id} style={{ marginBottom: "80px" }}>
                        <div class="food-grid-item grid-style-one">
                          <div class="food-thumb">
                            <img src={product.image} alt="Food" />
                          </div>
                          <div class="food-info">
                            <h3 className="food-title">
                              <Link to={`/product/${product.id}`}>{product.name}</Link>
                            </h3>
                            <p style={{
                              height: "50px", display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}>{product.description}</p>
                            <div class="food-price">{product.price}$</div>
                            <div class="food-cart-tools">
                              <a href="#" class="food-cart btn btn-default">Add to cart</a>
                              <a href="#" class="add-bookmark"><span
                                class="icon-heart"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ textAlign: "center", padding: "40px" }}>
                      <p>Không có sản phẩm nào trong danh mục này.</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};