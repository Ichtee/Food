import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./MenuPage.css";
export const MenuPage = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const { addItem } = useCart();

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
    const res = await fetch(
      `http://localhost:5000/products?categoryId=${categoryId}`
    );
    const data = await res.json();
    setProducts(data);
    setFilteredProducts(data);
    setCurrentPage(1);
  };

  const handleClick = (category) => {
    if (category.id === activeCategory) return;
    setActiveCategory(category.id);
    fetchProducts(category.id);
    setSearchTerm("");
    setSortOption("");
  };

  const handleAddCart = (product) => {
    addItem(product);
    alert(`Đã thêm "${product.name}" vào giỏ hàng`);
  };

  // Xử lý lọc + sắp xếp
  useEffect(() => {
    let data = [...products];

    if (searchTerm.trim() !== "") {
      data = data.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    switch (sortOption) {
      case "price-asc":
        data.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        data.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        data.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        data.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    setFilteredProducts(data);
    setCurrentPage(1);
  }, [searchTerm, sortOption, products]);

  // Tính toán phân trang
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="food-menu-block style-one home-foodmenu-nine ptb-100">
      <div className="container">
        {/* CATEGORY TAB */}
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
                      <span
                        className={item.image}
                        style={{ marginRight: "8px" }}
                      ></span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* SEARCH + SORT */}
        <div className="search-sort-row">
          <input
            type="text"
            className="search-input"
            placeholder=" Hôm nay bạn muốn ăn gì..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="sort-select"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="">-- Sắp xếp theo --</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
            <option value="name-asc">Tên A → Z</option>
            <option value="name-desc">Tên Z → A</option>
          </select>
        </div>

        {/* PRODUCT GRID */}
        <div className="row">
          {currentItems.length > 0 ? (
            currentItems.map((product) => (
              <div
                className="col-lg-4 col-md-6"
                key={product.id}
                style={{ marginBottom: "80px" }}
              >
                <div className="food-grid-item grid-style-one">
                  <div className="food-thumb" style={{ height: "300px" }}>
                    <img
                      src={product.image}
                      alt="Food"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />
                  </div>
                  <div className="food-info">
                    <h3 className="food-title">
                      <Link to={`/menu/${product.id}`}>{product.name}</Link>
                    </h3>
                    <p
                      style={{
                        height: "50px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {product.description}
                    </p>
                    <div className="food-price">
                      {product.price.toLocaleString()}₫
                    </div>
                    <div className="food-cart-tools">
                      <a
                        href="#"
                        className="food-cart btn btn-default"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAddCart(product);
                        }}
                      >
                        Add to cart
                      </a>
                      <a href="#" className="add-bookmark">
                        <span className="icon-heart"></span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <p>Không có sản phẩm nào phù hợp.</p>
            </div>
          )}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div
            className="pagination-container"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              marginTop: "30px",
            }}
          >
            <button
              className="btn btn-light"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              «
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={`btn ${
                  currentPage === index + 1 ? "btn-primary" : "btn-light"
                }`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button
              className="btn btn-light"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              »
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
