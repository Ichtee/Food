import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export const Header = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResult, setSearchResult] = useState([]);

  const { cart, removeItem } = useCart();

  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return null;

    return {
      id: userId,
      fullName: localStorage.getItem("userName") || "",
      email: localStorage.getItem("userEmail") || "",
      role: localStorage.getItem("userRole") || "user",
    };
  });

  useEffect(() => {
    const onAuthChanged = () => {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        setUser(null);
      } else {
        setUser({
          id: userId,
          fullName: localStorage.getItem("userName") || "",
          email: localStorage.getItem("userEmail") || "",
          role: localStorage.getItem("userRole") || "user",
        });
      }
    };

    window.addEventListener("auth:changed", onAuthChanged);
    window.addEventListener("userLogin", onAuthChanged);

    return () => {
      window.removeEventListener("auth:changed", onAuthChanged);
      window.removeEventListener("userLogin", onAuthChanged);
    };
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "userId" || e.key === "userName" || e.key === "userRole") {
        const userId = localStorage.getItem("userId");
        if (!userId) {
          setUser(null);
        } else {
          setUser({
            id: userId,
            fullName: localStorage.getItem("userName") || "",
            email: localStorage.getItem("userEmail") || "",
            role: localStorage.getItem("userRole") || "user",
          });
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    setUser(null);
    window.dispatchEvent(new Event("auth:changed"));
    navigate("/login");
  };

  // Gọi API khi component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch("http://localhost:5000/categories"),
          fetch("http://localhost:5000/products"),
        ]);

        const [catData, prodData] = await Promise.all([
          catRes.json(),
          prodRes.json(),
        ]);

        setCategories(catData);
        setProducts(prodData);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
      }
    };

    fetchData();
  }, []);

  //Xử lý tìm kiếm
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setSearchResult([]);
      return;
    }

    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
    );
    setSearchResult(filtered.slice(0, 6));
  }, [searchTerm, products]);

  const handleRemoveCart = (food) => {
    removeItem(food.id);
    alert(`Đã xoá "${food.name}" khỏi giỏ hàng`);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <header
        className="site-header header-style-thirteen intro-element header-absolute"
        style={{ backgroundColor: "#181818", position: "sticky" }}
      >
        <div className="navigation-area">
          <div className="container" style={{maxWidth: "1400px"}}>
            <div className="row">
              <div className="col-12">
                <div className="site-navigation">
                  <div className="site-branding">
                    <a href="/">
                      <img
                        src="/assets/images/logo/logo15.png"
                        alt="Site Logo"
                        style={{ maxWidth: "65%" }}
                      />
                    </a>
                  </div>

                  {/*Searching Bar */}
                  <div className="header-search">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Hôm nay bạn muốn ăn gì..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchResult.length > 0 && (
                      <ul className="search-dropdown">
                        {searchResult.map((p) => (
                          <li key={p.id}>
                            <Link
                              to={`menu/${p.id}`}
                              onclick={() => {
                                setSearchTerm("");
                                setSearchResult([]);
                              }}
                            >
                              <img src={p.image} alt={p.name} />
                              <div className="info">
                                <div className="name">{p.name}</div>
                                <div className="price">
                                  {p.price.toLocaleString()} đ
                                </div>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="header-right-area">
                    <nav className="navigation">
                      <div className="menu-wrapper">
                        <div className="menu-content">
                          <ul
                            className="mainmenu"
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              gap: "30px",
                            }}
                          >
                            <li className="megamenu">
                              <a href="/menu">Menu</a>
                              <ul className="sub-menu megamenu-main style-two">
                                <li>
                                  <div className="megamenu-wrapper">
                                    <div
                                      className="megamenu-bg-right bg-image"
                                      style={{
                                        backgroundImage:
                                          "url('/assets/images/bg/bg-food.jpg')",
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                      }}
                                    ></div>

                                    <div className="container megamenu-container">
                                      <div className="row">
                                        {/* Bên trái: các danh mục */}
                                        <div className="col-lg-7">
                                          <div className="row">
                                            {categories.map((cat) => {
                                              const catProducts =
                                                products.filter(
                                                  (p) => p.categoryId === cat.id
                                                );

                                              return (
                                                <div
                                                  key={cat.id}
                                                  className="col-lg-3 megamenu-column"
                                                >
                                                  <div className="megamenu-column-inner">
                                                    <h3 className="megamenu-heading">
                                                      {cat.name}
                                                    </h3>
                                                    <ul
                                                      className="custom-megamenu"
                                                      style={{
                                                        paddingBottom: "50px",
                                                      }}
                                                    >
                                                      {catProducts.length >
                                                      0 ? (
                                                        catProducts.map((p) => (
                                                          <li key={p.id}>
                                                            <Link
                                                              to={`/menu/${p.id}`}
                                                              className={
                                                                activeItem ===
                                                                p.id
                                                                  ? "active"
                                                                  : ""
                                                              }
                                                              onClick={() =>
                                                                setActiveItem(
                                                                  p.id
                                                                )
                                                              }
                                                            >
                                                              {p.name}
                                                            </Link>
                                                          </li>
                                                        ))
                                                      ) : (
                                                        <li>
                                                          <span className="text-muted">
                                                            No products
                                                          </span>
                                                        </li>
                                                      )}
                                                    </ul>
                                                  </div>
                                                </div>
                                              );
                                            })}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <a href="/about">About</a>
                            </li>
                            <li>
                              <a href="/contact">Contact</a>
                            </li>
                            {user?.role === "admin" && (
                              <li>
                                <a href="/dashboard">Dashboard</a>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </nav>
                  </div>

                  <div className="header-right-area">
                    <div className="intro-socail-share">
                      <div className="socail-share">
                        <a href="https://www.facebook.com/">
                          <span
                            className="fab fa-facebook-f"
                            style={{ fontSize: "20px" }}
                          ></span>
                        </a>
                        <a href="https://www.instagram.com/">
                          <span
                            className="fab fa-instagram"
                            style={{ fontSize: "20px" }}
                          ></span>
                        </a>
                      </div>
                    </div>

                    <div className="header-card-area">
                      <a href="#">
                        <span className="icon-paper-bag"></span>
                        <sup>{cart.length}</sup>
                      </a>
                      <div
                        className="cart-list"
                        style={{
                          maxHeight: "500px",
                          overflow: "scroll",
                          overflowX: "hidden",
                        }}
                      >
                        {cart.map((food) => (
                          <div className="cart-item" key={food.id}>
                            <div className="product-thumb">
                              <img
                                alt="Single product"
                                src={food.image}
                                style={{ borderRadius: "10px" }}
                              />
                            </div>

                            <div className="product-info">
                              <h4 className="title">{food.name}</h4>
                              <div>x {food.quantity || 1}</div>
                              <div className="price">
                                {food.price * food.quantity}$
                              </div>
                              <div className="icon-closed">
                                <a
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleRemoveCart(food);
                                  }}
                                >
                                  <i className="fas fa-times"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}

                        <div className="order-total">
                          <h4 className="order">
                            Total<span className="amount">{total}$</span>
                          </h4>
                        </div>

                        <div className="cart-btn-group">
                          <a
                            href="/cart"
                            className="btn btn-default btn-primary"
                          >
                            view cart
                          </a>
                          <a href="/checkout" className="btn btn-default">
                            Checkout
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="header-card-area">
                      <a href="#">
                        <span className="icon-user"></span>
                      </a>

                      <div
                        className="cart-list"
                        style={{
                          width: "150px",
                          padding: "20px 20px 10px 0",
                          margin: "0",
                        }}
                      >
                        <div
                          className="cart-item"
                          style={{ padding: "0", margin: "0", border: "0" }}
                        >
                          <ul
                            className="user-menu"
                            style={{
                              listStyle: "none",
                              display: "flex",
                              gap: "20px",
                              flexDirection: "column",
                            }}
                          >
                            {user ? (
                              <>
                                <li>
                                  <a href="/profile">Profile</a>
                                </li>
                                <li>
                                  <a href="/order">Order</a>
                                </li>
                                <li>
                                  <a
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleLogout();
                                    }}
                                  >
                                    Logout
                                  </a>
                                </li>
                              </>
                            ) : (
                              <>
                                <li>
                                  <a href="/login">Login</a>
                                </li>
                                <li>
                                  <a href="/register">Register</a>
                                </li>
                              </>
                            )}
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
