import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export const OrderPage = () => {
  const [allOrder, setAllOrder] = useState({});
  const userId = localStorage.getItem("userId");

  const fetchAllOrder = async () => {
    const res = await axios.get(`http://localhost:5000/orders?user_id=${userId}`);
    setAllOrder(res.data);
  }

  useEffect(() => {
    fetchAllOrder();
  }, [])

  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mt-10" style={{ display: "flex", justifyContent: "center", flexDirection: "column", marginBottom: "200px" }}>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center" style={{ paddingTop: "50px" }}>Order List</h2>

      <table className="w-full border-collapse text-center">
        <thead>
          <tr className="bg-gray-100 text-gray-700">
            <th className="p-3 border">Order ID</th>
            <th className="p-3 border">Customer</th>
            <th className="p-3 border">Total Amount</th>
            <th className="p-3 border">Status</th>
            <th className="p-3 border">Created At</th>
            <th className="p-3 border text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(allOrder).map((o) => (
            <tr key={o.id} className="hover:bg-gray-50">
              <td className="p-3 border font-medium">{o.id}</td>
              <td className="p-3 border">{o.userInfo.fullName}</td>
              <td className="p-3 border">{o.totalAmount}</td>
              <td className="p-3 border">
                <button
                  style={{ borderRadius: "5px" }}
                  className={`px-3 py-1 rounded-full text-sm font-semibold 
                    ${o.status === "pending" && "btn btn-info text-yellow-700"}
                    ${o.status === "processing" && "btn btn-warning text-white"}
                    ${o.status === "completed" && "btn btn-success text-green-700"}
                    ${o.status === "canceled" && "btn btn-danger text-red-700"}
                    `}
                >
                  {capitalize(o.status)}
                </button>
              </td>
              <td className="p-3 border">
                {new Date(o.createdAt).toLocaleString("vi-VN")}
              </td>
              <td className="p-3 border text-center">
                <Link
                  to={`/order/${o.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View Detail
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}