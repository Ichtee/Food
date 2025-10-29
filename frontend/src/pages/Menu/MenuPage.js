import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";

export const MenuPage = () => {

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const { addItem } = useWishlist();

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

  const handleAddWishlist = (product) => {
    addItem(product);
    alert(`Đã thêm "${product.name}" vào giỏ hàng`);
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
                          <div class="food-thumb" style={{ height: "300px" }}>
                            <img src={product.image} alt="Food"
                              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px" }}
                            />
                          </div>
                          <div class="food-info">
                            <h3 className="food-title">
                              <Link to={`/menu/${product.id}`}>{product.name}</Link>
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
                              <a href="#" class="food-cart btn btn-default"
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleAddWishlist(product);
                                }}
                              >Add to cart</a>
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