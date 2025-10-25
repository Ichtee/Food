import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useWishlist } from "../../context/WishlistContext";

export const SlideFood = ({ products }) => {
  const { addItem } = useWishlist();

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const handleAddWishlist = (product) => {
    addItem(product);
    alert(`Đã thêm "${product.name}" vào giỏ hàng`);
  };

  return (
    <div className="related-foodmenu-block style-two ptb-100">
      <div className="container">
        {products.length > 0 ? (
          <Slider {...sliderSettings}>
            {products.map((product) => (
              <div key={product.id} style={{ padding: "10px" }}>
                <div className="food-grid-item grid-style-one">
                  <div className="food-thumb" style={{ height: "300px" }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px" }}
                    />
                  </div>
                  <div className="food-info text-center mt-3">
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
                    <div className="food-price">{product.price}$</div>
                    <div className="food-cart-tools">
                      <a href="#" className="food-cart btn btn-default"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAddWishlist(product);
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
            ))}
          </Slider>
        ) : (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p>Không có sản phẩm nào trong danh mục này.</p>
          </div>
        )}
      </div>
    </div>
  );
};
