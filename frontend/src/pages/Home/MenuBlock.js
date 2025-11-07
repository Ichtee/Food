import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SlideFood } from "../Food/SlideFood";

export const MenuBlock = () => {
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
    if (category.id === activeCategory) return;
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
        <SlideFood products={products} />
      </div>
    </div>
  );
};