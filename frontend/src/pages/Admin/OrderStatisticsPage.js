import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const OrderStatisticsPage = () => {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(10);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
  });
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("userRole");
  const navigate = useNavigate();

  // Lấy danh sách đơn hàng
  const loadOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/orders");
      // Sắp xếp đơn hàng theo thời gian mới nhất
      const sortedOrders = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sortedOrders);
      calculateStats(sortedOrders);
    } catch (error) {
      console.error("Error loading orders:", error);
    }
  };

  // Tính toán thống kê
  const calculateStats = (orderData) => {
    const total = orderData.length;
    const revenue = orderData.reduce((sum, order) => sum + order.totalAmount, 0);

    setStats({
      totalOrders: total,
      totalRevenue: revenue,
      averageOrderValue: total > 0 ? revenue / total : 0,
    });
  };

  useEffect(() => {
    if (!userId && !(userRole === "admin")) {
      alert("Please login with admin account");
      navigate("/login");
      return;
    }

    loadOrders(); // Initial load

    // Set up polling interval
    const interval = setInterval(() => {
      loadOrders();
    }, 5000); // Check every 5 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  // Pagination logic
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(orders.length / ordersPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <>
      {(userId && (userRole === "admin")) && (
        <div className="shopping-checkout-section ptb-100" style={{ paddingTop: "100px" }}>
          <div className="container">
            <h2 className="text-center mb-5">Order Statistics</h2>

            {/* Overview statistics cards */}
            <div className="row mb-5">
              <div className="col-lg-4 mb-4">
                <div className="cart-total-area text-center" style={{ backgroundColor: "white", padding: "20px" }}>
                  <h4>Total Orders</h4>
                  <h2>{stats.totalOrders}</h2>
                </div>
              </div>
              <div className="col-lg-4 mb-4">
                <div className="cart-total-area text-center" style={{ backgroundColor: "white", padding: "20px" }}>
                  <h4>Total Revenue</h4>
                  <h2>${stats.totalRevenue.toLocaleString()}</h2>
                </div>
              </div>
              <div className="col-lg-4 mb-4">
                <div className="cart-total-area text-center" style={{ backgroundColor: "white", padding: "20px" }}>
                  <h4>Average Order Value</h4>
                  <h2>${stats.averageOrderValue.toLocaleString()}</h2>
                </div>
              </div>
            </div>

            {/* Order details table */}
            <div className="cart-total-area" style={{ backgroundColor: "white", padding: "20px" }}>
              <h3 className="mb-4">Order Details</h3>
              <div className="table-responsive">
                <table className="shop-table table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Order Date</th>
                      <th>Total Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.userInfo?.fullName || 'No name'}</td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td>${order.totalAmount.toLocaleString()}</td>
                        <td>
                          <span className={`badge ${order.status === "completed" ? "bg-success" :
                            order.status === "pending" ? "bg-warning" :
                              order.status === "cancelled" ? "bg-danger" : "bg-info"
                            }`}>
                            {order.status === "completed" ? "Completed" :
                              order.status === "pending" ? "Pending" :
                                order.status === "cancelled" ? "Cancelled" :
                                  order.status === "processing" ? "Processing" :
                                    order.status === "processing" ? "Processing" : order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* Pagination */}
                <div className="d-flex justify-content-center mt-4">
                  <nav>
                    <ul className="pagination">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => paginate(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          Previous
                        </button>
                      </li>
                      {[...Array(totalPages)].map((_, index) => (
                        <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                          <button
                            className="page-link"
                            onClick={() => paginate(index + 1)}
                          >
                            {index + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => paginate(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};