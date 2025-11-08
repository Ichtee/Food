import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const DashboardPage = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("userRole");

  useEffect(() => {

    if (!userId && !(userRole === "admin")) {
      alert("Please login with admin account");
      navigate("/login");
      return;
    }

  }, []);

  return (
    <>
      {(userId && (userRole === "admin")) && (
        <div className="shopping-checkout-section ptb-100" style={{ paddingTop: "100px" }}>
          <div className="container">
            <h2 className="text-center mb-5">Trang Quản Trị (Dashboard)</h2>
            <div className="row text-center">
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="cart-total-area" style={{ backgroundColor: "white", padding: "30px", borderRadius: "10px" }}>
                  <h4>Quản lý danh mục</h4>
                  <p>Thêm, sửa, xoá các danh mục sản phẩm</p>
                  <button className="btn btn-default mt-3" onClick={() => navigate("/category")}>
                    Vào trang
                  </button>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 mb-4">
                <div className="cart-total-area" style={{ backgroundColor: "white", padding: "30px", borderRadius: "10px" }}>
                  <h4>Quản lý sản phẩm</h4>
                  <p>Thêm, sửa, xoá sản phẩm trong cửa hàng</p>
                  <button className="btn btn-default mt-3" onClick={() => navigate("/product")}>
                    Vào trang
                  </button>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 mb-4">
                <div className="cart-total-area" style={{ backgroundColor: "white", padding: "30px", borderRadius: "10px" }}>
                  <h4>Quản lý người dùng</h4>
                  <p>Quản lý thông tin người dùng và quyền truy cập</p>
                  <button className="btn btn-default mt-3" onClick={() => navigate("/user")}>
                    Vào trang
                  </button>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 mb-4">
                <div className="cart-total-area" style={{ backgroundColor: "white", padding: "30px", borderRadius: "10px" }}>
                  <h4>Thống kê đơn hàng</h4>
                  <p>Xem báo cáo và thống kê đơn hàng</p>
                  <button className="btn btn-default mt-3" onClick={() => navigate("/order-statistics")}>
                    Vào trang
                  </button>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 mb-4">
                <div className="cart-total-area" style={{ backgroundColor: "white", padding: "30px", borderRadius: "10px" }}>
                  <h4>Quản lý đơn hàng</h4>
                  <p>Xử lý và cập nhật trạng thái đơn hàng</p>
                  <button className="btn btn-default mt-3" onClick={() => navigate("/order-management")}>
                    Vào trang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
