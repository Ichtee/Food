import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

export const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {

    if (!userId) {
      alert("Please log in view detail your order");
      navigate("/login");
      return;
    }

  }, []);

  const fetchOrderDetail = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/orders/${id}`);
      for (const p of Object.values(res.data.products)) {
        const pDetail = await axios.get(
          `http://localhost:5000/products/${p.product_id}`
        );
        p.data = pDetail.data;
      }

      setOrder(res.data);
    } catch (err) {
      console.error("Error fetching order detail:", err);
    }
  };

  useEffect(() => {
    fetchOrderDetail();
  }, [id]);

  if (!order) {
    return;
  }

  const { userInfo, products, totalAmount, status, createdAt } = order;

  return (
    <>
      {userId && (
        <div className="container my-5" style={{ paddingBottom: "100px" }}>
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h2 className="mb-4 text-primary fw-bold text-center">
                Order Detail #{order.id}
              </h2>

              {/* Customer Information */}
              <div className="mb-4">
                <h5 className="fw-semibold border-bottom pb-2 mb-3">
                  Customer Information
                </h5>
                <div className="row">
                  <div className="col-md-6 mb-2">
                    <strong>Full Name:</strong> {userInfo?.fullName}
                  </div>
                  <div className="col-md-6 mb-2">
                    <strong>Phone:</strong> {userInfo?.phone}
                  </div>
                  <div className="col-md-6 mb-2">
                    <strong>Address:</strong> {userInfo?.address}
                  </div>
                  <div className="col-md-6 mb-2">
                    <strong>Note:</strong> {userInfo?.note || "No notes"}
                  </div>
                </div>
              </div>

              {/* Product List */}
              <div className="mb-4">
                <h5 className="fw-semibold border-bottom pb-2 mb-3">Products</h5>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr className="text-center">
                        <th>#</th>
                        <th>Name</th>
                        <th>Image</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products?.map((p, index) => (
                        <tr key={p.product_id}>
                          <td className="text-center">{index + 1}</td>
                          <td>{p.data.name}</td>
                          <td className="product-thumbnail text-center">
                            <a href={`http://localhost:3000/menu/${p.product_id}`}>
                              <img
                                src={p.data.image}
                                style={{
                                  width: "50px",
                                  height: "50px",
                                  objectFit: "cover",
                                  borderRadius: "10px",
                                }}
                                alt={p.data.name}
                              />
                            </a>
                          </td>
                          <td className="text-center">{p.price}</td>
                          <td className="text-center">{p.stock}</td>
                          <td className="text-center">{p.price * p.stock}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                <h5 className="fw-bold">
                  Total Amount After Tax and Shipping Fee:{" "}
                  <span className="text-danger">{totalAmount}</span>
                </h5>
              </div>

              {/* Created Date */}
              <p className="text-muted mt-2">
                Created At: {new Date(createdAt).toLocaleString("vi-VN")}
              </p>

              {/* Back Button */}
              <div className="text-center mt-4">
                <Link to="/order" className="btn btn-outline-primary">
                  ← Back to Orders
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
