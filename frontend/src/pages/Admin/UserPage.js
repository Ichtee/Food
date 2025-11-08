import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const UserPage = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    fullName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    role: "user",
    image: "",
    status: true,
    dateOfBirth: "",
    gender: "Male",
  });
  const [isEditing, setIsEditing] = useState(false);
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("userRole");
  const navigate = useNavigate();

  // Lấy danh sách user
  const loadUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    if (!userId && !(userRole === "admin")) {
      alert("Please login with admin account");
      navigate("/login");
      return;
    }

    loadUsers();
  }, []);

  // Xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Thêm hoặc sửa user
  const handleSubmit = async () => {
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      alert("Họ tên, email và mật khẩu không được để trống!");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/users/${formData.id}`, formData);
        alert("Cập nhật người dùng thành công!");
      } else {
        const newUser = {
          ...formData,
          id: `u${users.length + 1}`,
          otpList: [],
        };
        await axios.post("http://localhost:5000/users", newUser);
        alert("Thêm người dùng thành công!");
      }

      setFormData({
        id: "",
        fullName: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "user",
        image: "",
        status: true,
        dateOfBirth: "",
        gender: "Male",
      });
      setIsEditing(false);
      loadUsers();
    } catch (error) {
      console.error("Lỗi khi lưu người dùng:", error);
      alert("Không thể lưu người dùng!");
    }
  };

  // Sửa
  const handleEdit = (user) => {
    setFormData(user);
    setIsEditing(true);
  };

  // Xóa
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xoá người dùng này không?")) {
      await axios.delete(`http://localhost:5000/users/${id}`);
      alert("Xoá người dùng thành công!");
      loadUsers();
    }
  };

  return (
    <>
      {(userId && (userRole === "admin")) && (
        <div
          className="shopping-checkout-section ptb-100"
          style={{ paddingTop: "100px" }}
        >
          <div className="container">
            <div className="row">
              {/* Cột form */}
              <div className="col-lg-4 col-md-6">
                <div className="checkout-form-row">
                  <h3 className="heading-medium">
                    {isEditing ? "Cập nhật người dùng" : "Thêm người dùng mới"}
                  </h3>
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-controllar"
                      name="fullName"
                      placeholder="Họ tên"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      className="form-controllar"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="password"
                      className="form-controllar"
                      name="password"
                      placeholder="Mật khẩu"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-controllar"
                      name="phone"
                      placeholder="Số điện thoại"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-controllar"
                      name="address"
                      placeholder="Địa chỉ"
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-controllar"
                      name="image"
                      placeholder="Đường dẫn ảnh (URL)"
                      value={formData.image}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Ngày sinh:</label>
                    <input
                      type="date"
                      className="form-controllar"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Giới tính:</label>
                    <select
                      className="form-controllar"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="Male">Nam</option>
                      <option value="Female">Nữ</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Vai trò:</label>
                    <select
                      className="form-controllar"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="text-center">
                    <button className="btn btn-default" onClick={handleSubmit}>
                      {isEditing ? "Cập nhật" : "Thêm mới"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Cột bảng danh sách */}
              <div className="col-lg-8 col-md-6">
                <div
                  className="cart-total-area"
                  style={{ backgroundColor: "white", padding: "20px" }}
                >
                  <h3 className="heading-medium">Danh sách người dùng</h3>
                  <table className="shop-table table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Tên</th>
                        <th>Email</th>
                        <th>Số điện thoại</th>
                        <th>Vai trò</th>
                        <th>Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td>{u.id}</td>
                          <td>{u.fullName}</td>
                          <td>{u.email}</td>
                          <td>{u.phone || "Chưa có"}</td>{" "}
                          {/* Nếu chưa nhập thì hiển thị “Chưa có” */}
                          <td>{u.role}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-warning me-2"
                              onClick={() => handleEdit(u)}
                            >
                              Sửa
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(u.id)}
                            >
                              Xoá
                            </button>
                          </td>
                        </tr>
                      ))}

                      {users.length === 0 && (
                        <tr>
                          <td colSpan="6" className="text-center">
                            Chưa có người dùng nào.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
