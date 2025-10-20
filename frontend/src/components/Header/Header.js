export const Header = () => {
  return (
    <>
      <header className="site-header header-style-thirteen intro-element header-absolute" style={{ backgroundColor: "#181818", position: "sticky" }}>
        <div className="navigation-area">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="site-navigation">
                  <div className="site-branding">
                    <a href="/">
                      <img src="assets/images/logo/logo15.png" alt="Site Logo" />
                    </a>
                  </div>
                  <div className="header-right-area">
                    <nav className="navigation">
                      <div className="menu-wrapper">
                        <div className="menu-content">
                          <ul className="mainmenu" style={{ display: "flex", justifyContent: "center", gap: "30px" }}>
                            <li><a href="/">Home</a></li>
                            <li className="megamenu">
                              <a href="/menu">Menu</a>
                              <ul className="sub-menu megamenu-main style-two">
                                <li>
                                  <div className="megamenu-wrapper">
                                    <div className="megamenu-bg-right bg-image"
                                      style={{ backgroundImage: "url('assets/images/bg/bg-food.jpg')" }}>
                                    </div>
                                    <div className="container megamenu-container">
                                      <div className="row">
                                        <div className="col-lg-7">
                                          <div className="row">
                                            <div
                                              className="col-lg-4 megamenu-column">
                                              <div
                                                className="megamenu-column-inner">
                                                <h3
                                                  className="megamenu-heading">
                                                  Burger</h3>
                                                <ul className="custom-megamenu">
                                                  <li><a
                                                    href="#0">Beef</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Chicken</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Fish</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Seafoods</a>
                                                  </li>
                                                  <li><a href="#0">Kids
                                                    Meal</a></li>
                                                  <li><a
                                                    href="#0">Breakfast</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Buffalo</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Spicy</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Pizza</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Italian</a>
                                                  </li>
                                                  <li><a href="#0">New</a>
                                                  </li>
                                                </ul>
                                              </div>
                                            </div>
                                            <div
                                              className="col-lg-4 megamenu-column">
                                              <div
                                                className="megamenu-column-inner">
                                                <h3
                                                  className="megamenu-heading">
                                                  Pizza & Pasta</h3>
                                                <ul className="custom-megamenu">
                                                  <li><a
                                                    href="#0">Beef</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Chicken</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Fish</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Seafoods</a>
                                                  </li>
                                                  <li><a href="#0">Kids
                                                    Meal</a></li>
                                                  <li><a
                                                    href="#0">Breakfast</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Buffalo</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Spicy</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Pizza</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Italian</a>
                                                  </li>
                                                  <li><a href="#0">New</a>
                                                  </li>
                                                </ul>
                                              </div>
                                            </div>
                                            <div
                                              className="col-lg-4 megamenu-column">
                                              <div
                                                className="megamenu-column-inner">
                                                <h3
                                                  className="megamenu-heading">
                                                  Salads</h3>
                                                <ul className="custom-megamenu">
                                                  <li><a href="#0">Greek
                                                    Salads</a></li>
                                                  <li><a href="#0">Cheese
                                                    Salads</a></li>
                                                  <li><a href="#0">Cezar
                                                    Salads</a></li>
                                                  <li><a href="#0">Mexican
                                                    Salads</a></li>
                                                </ul>
                                              </div>
                                              <div
                                                className="megamenu-column-inner">
                                                <h3
                                                  className="megamenu-heading">
                                                  Sides</h3>
                                                <ul className="custom-megamenu">
                                                  <li><a href="#0">Farm
                                                    Fries</a></li>
                                                  <li><a
                                                    href="#0">Beef</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Chicken</a>
                                                  </li>
                                                  <li><a
                                                    href="#0">Fish</a>
                                                  </li>
                                                </ul>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </li>
                            <li><a href="/about">About</a></li>
                            <li><a href="/contact">Contact</a></li>
                            <li><a href="/dashboard">Dashboard</a></li>
                          </ul>
                        </div>
                      </div>
                    </nav>
                  </div>

                  <div className="header-right-area">

                    <div className="intro-socail-share">
                      <div className="socail-share">
                        <a href="#"><span className="fab fa-facebook-f" style={{ fontSize: "20px" }}></span></a>
                        <a href="#"><span className="fab fa-instagram" style={{ fontSize: "20px" }}></span></a>
                      </div>
                    </div>

                    <div className="header-card-area">
                      <a href="#">
                        <span className="icon-paper-bag"></span>
                        <sup>2</sup>
                      </a>
                      <div className="cart-list">
                        <div className="cart-item">
                          <div className="product-thumb">
                            <img alt="Single product" src="assets/images/foodmenu/small/1.png" />
                          </div>

                          <div className="product-info">
                            <h4 className="title">Junior Chicken Burger</h4>
                            <div className="price">12.<sub>00</sub>€</div>
                            <div className="icon-closed">
                              <a href="#"><i className="fas fa-times"></i></a>
                            </div>
                          </div>

                        </div>

                        <div className="cart-item">
                          <div className="product-thumb">
                            <img alt="Single product" src="assets/images/foodmenu/small/2.png" />
                          </div>

                          <div className="product-info">
                            <h4 className="title">Chicken Happy Meal</h4>
                            <div className="price">15.<sub>00</sub>€</div>
                            <div className="icon-closed">
                              <a href="#"><i className="fas fa-times"></i></a>
                            </div>
                          </div>

                        </div>

                        <div className="cart-item">
                          <div className="product-thumb">
                            <img alt="Single product" src="assets/images/foodmenu/small/3.png" />
                          </div>

                          <div className="product-info">
                            <h4 className="title">Beef Philly Burger</h4>
                            <div className="price">10.<sub>00</sub>€ <span>X2</span></div>
                            <div className="icon-closed">
                              <a href="#"><i className="fas fa-times"></i></a>
                            </div>
                          </div>

                        </div>

                        <div className="order-total">
                          <h4 className="order">Sub Total<span className="amount">14.<sup>00€</sup></span>
                          </h4>
                        </div>

                        <div className="cart-btn-group">
                          <a href="cart.html" className="btn btn-default btn-primary">view cart</a>
                          <a href="checkout.html" className="btn btn-default">Checkout</a>
                        </div>
                      </div>
                    </div>

                    <div className="header-card-area">
                      <a href="#">
                        <span className="icon-user"></span>
                      </a>
                      
                      <div className="cart-list" style={{width: "150px", padding: "20px 20px 10px 0", margin: "0"}}>
                        <div className="cart-item" style={{padding: "0", margin: "0", border: "0"}}>
                          <ul className="user-menu" style={{listStyle: "none", display: "flex", gap: "20px", flexDirection: "column"}}>
                            <li><a href="/login">Login</a></li>
                            <li><a href="/register">Register</a></li>
                            <li><a href="/profile">Profile</a></li>
                            <li><a href="/logout">Logout</a></li>
                          </ul>
                        </div>
                      </div>

                    </div>

                    <div className="hamburger-menus">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
