import React, { useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

export const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(10);
  const [filters, setFilters] = useState({
    status: "all",
    search: ""
  });
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("userRole");
  const navigate = useNavigate();

  // WebSocket connection setup
  useEffect(() => {
    if (!userId && !(userRole === "admin")) {
      alert("Please login with admin account");
      navigate("/login");
      return;
    }

    const ws = new WebSocket('ws://localhost:5000');

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'orderUpdate') {
        loadData();
      }
    };

    return () => {
      ws.close();
    };
  }, []);

  // Lấy danh sách đơn hàng và sản phẩm
  const loadData = async () => {
    console.log("loadData called");
    try {
      const [ordersRes, productsRes] = await Promise.all([
        axios.get("http://localhost:5000/orders"),
        axios.get("http://localhost:5000/products")
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
      // Không gọi applyFilters ở đây nữa
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  // Hàm lấy thông tin sản phẩm từ id
  const getProductInfo = (productId) => {
    return products.find(p => p.id === productId) || { name: "Product not found", price: 0 };
  };

  // Xử lý thay đổi bộ lọc
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Áp dụng bộ lọc
  const applyFilters = (orderData = orders) => {
    let filtered = [...orderData];

    // Chỉ lấy đơn hàng trong ngày hiện tại
    const today = new Date();
    filtered = filtered.filter(order => {
      const orderDate = new Date(order.createdAt);
      return orderDate.getDate() === today.getDate() &&
        orderDate.getMonth() === today.getMonth() &&
        orderDate.getFullYear() === today.getFullYear();
    });

    // Lọc theo search text
    if (filters.search.trim()) {
      const searchText = filters.search.toLowerCase().trim();
      filtered = filtered.filter(order =>
        order.id.toString().toLowerCase().includes(searchText) ||
        order.userInfo.fullName.toLowerCase().includes(searchText) ||
        order.userInfo.phone.toLowerCase().includes(searchText) ||
        order.status.toLowerCase().includes(searchText)
      );
    }

    // Lọc theo trạng thái
    if (filters.status !== "all") {
      filtered = filtered.filter(order => order.status === filters.status);
    }

    // Lọc theo ngày
    if (filters.startDate) {
      filtered = filtered.filter(order =>
        new Date(order.createdAt) >= new Date(filters.startDate)
      );
    }
    if (filters.endDate) {
      filtered = filtered.filter(order =>
        new Date(order.createdAt) <= new Date(filters.endDate)
      );
    }

    // Định nghĩa thứ tự ưu tiên của trạng thái
    const statusPriority = {
      'pending': 1,
      'processing': 2,
      'completed': 3,
      'cancelled': 4
    };

    // Sắp xếp theo trạng thái và thời gian
    filtered.sort((a, b) => {
      // Nếu trạng thái khác nhau, sắp xếp theo độ ưu tiên
      if (a.status !== b.status) {
        return statusPriority[a.status] - statusPriority[b.status];
      }
      // Nếu cùng trạng thái, sắp xếp theo thời gian mới nhất
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    setFilteredOrders(filtered);
  };

  // Load initial data and set up auto-refresh
  useEffect(() => {
    loadData(); // Initial load

    // Set up polling interval
    const interval = setInterval(() => {
      loadData();
    }, 5000); // Check every 5 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (orders.length > 0) {
      applyFilters(orders);
    }
  }, [orders, filters]);

  // Cập nhật trạng thái đơn hàng
  const handleUpdateStatus = async (orderId, newStatus) => {
    const loadingToast = toast.loading('Updating order status...');
    try {
      await axios.patch(`http://localhost:5000/orders/${orderId}`, {
        status: newStatus,
      });

      // Cập nhật state orders
      const updatedOrders = orders.map(order =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      );
      setOrders(updatedOrders);

      // Cập nhật selectedOrder nếu đang xem chi tiết
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => ({
          ...prev,
          status: newStatus
        }));
      }

      toast.success('Status updated successfully!', {
        id: loadingToast,
        duration: 2000
      });
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error('Failed to update status!', {
        id: loadingToast,
        duration: 3000
      });
    }
  };

  // Xem chi tiết đơn hàng
  const handleViewDetails = (order) => {
    if (order) {
      setSelectedOrder({
        ...order,
        products: order.products || [],
        note: order.note || "",
        totalAmount: order.totalAmount || 0
      });
    }
  };

  // Pagination logic
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <>
      {(userId && (userRole === "admin")) && (
        <div className="shopping-checkout-section ptb-100" style={{
          paddingTop: "100px",
          backgroundColor: "#f8f9fa"
        }}>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                borderRadius: '8px',
                background: '#333',
                color: '#fff',
              },
              success: {
                style: {
                  background: '#2ecc71',
                },
              },
              error: {
                style: {
                  background: '#e74c3c',
                },
              },
            }}
          />
          <div className="container">
            <h2 style={{
              color: "#2c3e50",
              fontWeight: "600",
              margin: "0",
              marginBottom: "30px",
              fontSize: "2.5rem",
              textAlign: "center"
            }}>Order Management</h2>

            <div className="d-flex justify-content-center gap-4 mb-5">
              <div className="stat-card" style={{
                backgroundColor: "#fff",
                padding: "20px 30px",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                textAlign: "center",
                minWidth: "200px"
              }}>
                <h5 style={{ color: "#7f8c8d", margin: "0 0 8px 0", fontSize: "1rem" }}>Total Orders</h5>
                <h3 style={{ color: "#2c3e50", margin: "0", fontSize: "1.8rem" }}>
                  {orders.filter(order => {
                    const orderDate = new Date(order.createdAt);
                    const today = new Date();
                    return orderDate.getDate() === today.getDate() &&
                      orderDate.getMonth() === today.getMonth() &&
                      orderDate.getFullYear() === today.getFullYear();
                  }).length}
                </h3>
              </div>
              <div className="stat-card" style={{
                backgroundColor: "#fff3e0",
                padding: "20px 30px",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                textAlign: "center",
                minWidth: "200px"
              }}>
                <h5 style={{ color: "#7f8c8d", margin: "0 0 8px 0", fontSize: "1rem" }}>Pending Orders</h5>
                <h3 style={{ color: "#f39c12", margin: "0", fontSize: "1.8rem" }}>
                  {orders.filter(order => {
                    const orderDate = new Date(order.createdAt);
                    const today = new Date();
                    return orderDate.getDate() === today.getDate() &&
                      orderDate.getMonth() === today.getMonth() &&
                      orderDate.getFullYear() === today.getFullYear() &&
                      order.status === 'pending';
                  }).length}
                </h3>
              </div>
              <div className="stat-card" style={{
                backgroundColor: "#e3f2fd",
                padding: "20px 30px",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                textAlign: "center",
                minWidth: "200px"
              }}>
                <h5 style={{ color: "#7f8c8d", margin: "0 0 8px 0", fontSize: "1rem" }}>Processing Orders</h5>
                <h3 style={{ color: "#3498db", margin: "0", fontSize: "1.8rem" }}>
                  {orders.filter(order => {
                    const orderDate = new Date(order.createdAt);
                    const today = new Date();
                    return orderDate.getDate() === today.getDate() &&
                      orderDate.getMonth() === today.getMonth() &&
                      orderDate.getFullYear() === today.getFullYear() &&
                      order.status === 'processing';
                  }).length}
                </h3>
              </div>
              <div className="stat-card" style={{
                backgroundColor: "#e8f5e9",
                padding: "20px 30px",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                textAlign: "center",
                minWidth: "200px"
              }}>
                <h5 style={{ color: "#7f8c8d", margin: "0 0 8px 0", fontSize: "1rem" }}>Completed Orders</h5>
                <h3 style={{ color: "#27ae60", margin: "0", fontSize: "1.8rem" }}>
                  {orders.filter(order => {
                    const orderDate = new Date(order.createdAt);
                    const today = new Date();
                    return orderDate.getDate() === today.getDate() &&
                      orderDate.getMonth() === today.getMonth() &&
                      orderDate.getFullYear() === today.getFullYear() &&
                      order.status === 'completed';
                  }).length}
                </h3>
              </div>
              <div className="stat-card" style={{
                backgroundColor: "#ffebee",
                padding: "20px 30px",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                textAlign: "center",
                minWidth: "200px"
              }}>
                <h5 style={{ color: "#7f8c8d", margin: "0 0 8px 0", fontSize: "1rem" }}>Cancelled Orders</h5>
                <h3 style={{ color: "#e74c3c", margin: "0", fontSize: "1.8rem" }}>
                  {orders.filter(order => {
                    const orderDate = new Date(order.createdAt);
                    const today = new Date();
                    return orderDate.getDate() === today.getDate() &&
                      orderDate.getMonth() === today.getMonth() &&
                      orderDate.getFullYear() === today.getFullYear() &&
                      order.status === 'cancelled';
                  }).length}
                </h3>
              </div>
            </div>

            {/* Filters */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="position-relative" style={{ width: "300px" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search orders..."
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  style={{
                    padding: "12px",
                    paddingLeft: "40px",
                    borderRadius: "8px",
                    border: "1px solid #e0e0e0",
                    backgroundColor: "#fff",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                  }}
                />
                <i className="fas fa-search" style={{
                  position: "absolute",
                  left: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#95a5a6"
                }}></i>
              </div>
              <select
                className="form-select"
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #e0e0e0",
                  backgroundColor: "#fff",
                  width: "200px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                }}
              >
                <option value="all">All Orders</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="row">
              {/* Danh sách đơn hàng */}
              <div className={selectedOrder ? "col-lg-8" : "col-lg-12"}>
                <div style={{
                  backgroundColor: "white",
                  padding: "25px",
                  borderRadius: "15px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                }}>
                  <div className="table-responsive">
                    <table className="table" style={{ marginBottom: "0" }}>
                      <thead>
                        <tr style={{ backgroundColor: "#f8f9fa" }}>
                          <th style={{ padding: "15px", fontWeight: "500", color: "#2c3e50", borderBottom: "2px solid #e0e0e0" }}>Order ID</th>
                          <th style={{ padding: "15px", fontWeight: "500", color: "#2c3e50", borderBottom: "2px solid #e0e0e0" }}>Customer</th>
                          <th style={{ padding: "15px", fontWeight: "500", color: "#2c3e50", borderBottom: "2px solid #e0e0e0" }}>Order Date</th>
                          <th style={{ padding: "15px", fontWeight: "500", color: "#2c3e50", borderBottom: "2px solid #e0e0e0" }}>Total Amount</th>
                          <th style={{ padding: "15px", fontWeight: "500", color: "#2c3e50", borderBottom: "2px solid #e0e0e0" }}>Status</th>
                          <th style={{ padding: "15px", fontWeight: "500", color: "#2c3e50", borderBottom: "2px solid #e0e0e0" }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentOrders.map((order) => (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.userInfo.fullName}</td>
                            <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                            <td>${order.totalAmount.toLocaleString()}</td>
                            <td>
                              <select
                                className="form-select"
                                value={order.status}
                                onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                style={{
                                  padding: "8px",
                                  borderRadius: "6px",
                                  border: "1px solid #e0e0e0",
                                  fontSize: "0.9rem",
                                  backgroundColor:
                                    order.status === "completed" ? "#e8f5e9" :
                                      order.status === "pending" ? "#fff3e0" :
                                        order.status === "processing" ? "#e3f2fd" :
                                          order.status === "cancelled" ? "#ffebee" : "#ffffff"
                                }}
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td>
                              <button
                                className="btn btn-sm"
                                style={{
                                  backgroundColor: "#3498db",
                                  color: "white",
                                  padding: "8px 16px",
                                  borderRadius: "6px",
                                  border: "none",
                                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                                  transition: "all 0.3s ease"
                                }}
                                onClick={() => handleViewDetails(order)}
                              >
                                Details
                              </button>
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

              {/* Chi tiết đơn hàng */}
              {selectedOrder && (
                <div className="col-lg-4">
                  <div style={{
                    backgroundColor: "white",
                    padding: "25px",
                    borderRadius: "15px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                  }}>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 style={{
                        color: "#2c3e50",
                        fontWeight: "500",
                        margin: "0"
                      }}>Order Details #{selectedOrder.id}</h4>
                      <button
                        className="btn btn-sm"
                        onClick={() => setSelectedOrder(null)}
                        style={{
                          backgroundColor: "#e0e0e0",
                          color: "#2c3e50",
                          width: "32px",
                          height: "32px",
                          padding: "0",
                          borderRadius: "50%",
                          border: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.3s ease"
                        }}
                      >
                        ×
                      </button>
                    </div>
                    <div className="order-details">
                      <p><strong>Customer:</strong> {selectedOrder.userInfo.fullName}</p>
                      <p><strong>Phone:</strong> {selectedOrder.userInfo.phone}</p>
                      <p><strong>Address:</strong> {selectedOrder.userInfo.address}</p>
                      <p><strong>Order Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                      <hr />
                      <h5>Customer Information:</h5>
                      <p><strong>Full Name:</strong> {selectedOrder.userInfo?.fullName}</p>
                      <p><strong>Phone:</strong> {selectedOrder.userInfo?.phone}</p>
                      <p><strong>Address:</strong> {selectedOrder.userInfo?.address}</p>
                      <hr />
                      <h5>Products:</h5>
                      <ul className="list-unstyled">
                        {selectedOrder.products && selectedOrder.products.map((product, index) => {
                          const productInfo = getProductInfo(product.product_id);
                          return (
                            <li key={index} className="mb-2">
                              <strong>{productInfo.name}</strong><br />
                              Quantity: {product.stock} x ${product.price.toLocaleString()} =
                              ${(product.price * product.stock).toLocaleString()}
                            </li>
                          );
                        })}
                        {(!selectedOrder.products || selectedOrder.products.length === 0) && (
                          <li>No product information</li>
                        )}
                      </ul>
                      <hr />
                      <h5>Total Amount: ${selectedOrder.totalAmount ? selectedOrder.totalAmount.toLocaleString() : 0}</h5>
                      <p><strong>Note:</strong> {selectedOrder.userInfo?.note || "None"}</p>
                      <hr />
                      <div className="mt-3">
                        <h5>Status:</h5>
                        <div
                          style={{
                            padding: "12px 16px",
                            borderRadius: "8px",
                            backgroundColor:
                              selectedOrder.status === "completed" ? "#e8f5e9" :
                                selectedOrder.status === "pending" ? "#fff3e0" :
                                  selectedOrder.status === "processing" ? "#e3f2fd" :
                                    selectedOrder.status === "cancelled" ? "#ffebee" : "#ffffff",
                            color:
                              selectedOrder.status === "completed" ? "#27ae60" :
                                selectedOrder.status === "pending" ? "#f39c12" :
                                  selectedOrder.status === "processing" ? "#3498db" :
                                    selectedOrder.status === "cancelled" ? "#e74c3c" : "#2c3e50",
                            fontWeight: "500",
                            fontSize: "1rem",
                            textTransform: "capitalize",
                            textAlign: "center",
                            border: "1px solid",
                            borderColor:
                              selectedOrder.status === "completed" ? "#a5d6a7" :
                                selectedOrder.status === "pending" ? "#ffe0b2" :
                                  selectedOrder.status === "processing" ? "#90caf9" :
                                    selectedOrder.status === "cancelled" ? "#ffcdd2" : "#e0e0e0"
                          }}
                        >
                          {selectedOrder.status}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};