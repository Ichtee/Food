import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const OrderPage = () => {
  const [allOrder, setAllOrder] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  const fetchAllOrder = async () => {
    const res = await axios.get(
      `http://localhost:5000/orders?user_id=${userId}`
    );
    setAllOrder(
      res.data.sort((a, b) => Number(a.id.slice(1)) < Number(b.id.slice(1)) ? 1 : -1)
    );
  };

  useEffect(() => {

    if (!userId) {
      alert("Please log in to view your order");
      navigate("/login");
      return;
    }

    fetchAllOrder();
  }, []);

  const capitalize = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

  // ========= PHÂN TRANG ==========
  const totalOrders = Object.values(allOrder);
  const totalPages = Math.ceil(totalOrders.length / ordersPerPage);
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = totalOrders.slice(indexOfFirstOrder, indexOfLastOrder);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };
  // ===============================

  return (
    <>
      {userId && (
        <div
          className="bg-white shadow-md rounded-2xl p-6 mt-10"
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            marginBottom: "200px",
          }}
        >
          <h2
            className="text-2xl fw-bold text-center mb-4"
            style={{ paddingTop: "40px" }}
          >
            Order List
          </h2>

          <table className="table table-bordered table-striped text-center align-middle">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.map((o) => (
                <tr key={o.id}>
                  <td className="fw-semibold">{o.id}</td>
                  <td>{o.userInfo.fullName}</td>
                  <td>{o.totalAmount}</td>
                  <td>
                    <span
                      className={`badge rounded-pill px-3 py-2 text-capitalize`}
                      style={{
                        backgroundColor:
                          o.status === "completed" ? "#e8f5e9" :
                            o.status === "pending" ? "#fff3e0" :
                              o.status === "processing" ? "#e3f2fd" :
                                o.status === "cancelled" ? "#ffebee" : "#ffffff"
                      }}
                    >
                      {capitalize(o.status)}
                    </span>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td>
                    <Link
                      to={`/order/${o.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      View Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ========= PHÂN TRANG NÚT KIỂU BẠN GỬI ========= */}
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
                  className={`btn ${currentPage === index + 1 ? "btn-primary" : "btn-light"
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
      )}
    </>
  );
};
