import React from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";


export const MenuBlock = () => {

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

  const renderFoodItem = (img, title, price, favorite = false) => (
    <div className="food-grid-item grid-style-one" key={title}>
      {favorite && (
        <div className="food-favorit">
          <span className="icon-star-full"></span>
        </div>
      )}
      <div className="food-thumb">
        <img src={img} alt="Food" />
      </div>
      <div className="food-info" style={{ paddingBottom: "50px" }}>
        <h3 className="food-title">
          <a href="#">{title}</a>
        </h3>
        <p>
          From grilled Tandoori chicken burgers to simple chicken burgers with
          garlic mayonnaise, put a new twist on an old barbecue.
        </p>
        <div className="food-price">
          {price}
          <sub>.99£</sub>
        </div>
        <div className="food-cart-tools">
          <a href="#" className="food-cart btn btn-default">
            Add to cart
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="food-menu-block style-one home-foodmenu-nine ptb-100">
        <div className="container">
          {/* Category */}
          <div className="row">
            <div className="col-12">
              <div className="filter-foodmenu-tab">
                <ul className="nav nav-tabs" role="tablist">
                  <li>
                    <a data-toggle="tab" href="#foodmenu1" role="tab"><span
                      className=" icon-beef"></span>Beef</a>
                  </li>
                  <li>
                    <a className="active" data-toggle="tab" href="#foodmenu2" role="tab"><span
                      className="icon-chicken"></span> Chicken</a>
                  </li>
                  <li>
                    <a data-toggle="tab" href="#foodmenu3" role="tab"><span
                      className="icon-buger-and-soda"></span> combo</a>
                  </li>
                  <li>
                    <a data-toggle="tab" href="#foodmenu4" role="tab"><span
                      className="icon-breakfast"></span> kids</a>
                  </li>
                  <li>
                    <a data-toggle="tab" href="#foodmenu5" role="tab"><span className="icon-soda"></span>
                      Drinks</a>
                  </li>
                  <li>
                    <a data-toggle="tab" href="#foodmenu6" role="tab"><span
                      className="icon-french-fries"></span> Sides</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Product */}
          <div className="row">
            <div className="col-12">
              <div className="tab-content filter-foodmenu-tab-content">
                {/* Tab 1 */}
                <div
                  className="tab-pane fade active show"
                  id="foodmenu1"
                  role="tabpanel"
                  data-animate="hg-fadeInUp"
                >
                  <OwlCarousel
                    className="foodmenu_carousel_five owl-theme carousel-arrow carousel-align-center"
                    {...options}
                  >
                    {renderFoodItem(
                      "assets/images/foodmenu/burger/burger1.png",
                      "Middle Eastern Chicken Burgers",
                      11
                    )}
                    {renderFoodItem(
                      "assets/images/foodmenu/burger/burger2.png",
                      "Ricardo's Chicken Burger",
                      15
                    )}
                    {renderFoodItem(
                      "assets/images/foodmenu/burger/burger3.png",
                      "Provencal Chicken Burger",
                      22,
                      true
                    )}
                    {renderFoodItem(
                      "assets/images/foodmenu/burger/burger1.png",
                      "Middle Eastern Chicken Burgers",
                      11
                    )}
                  </OwlCarousel>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}