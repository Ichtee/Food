import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ id: "", name: "", description: "" });
  const [isEditing, setIsEditing] = useState(false);
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("userRole");
  const navigate = useNavigate();

  // Lấy dữ liệu categories từ backend
  const loadCategories = async () => {
    const res = await axios.get("http://localhost:5000/categories");
    setCategories(res.data);
  };

  useEffect(() => {
    if (!userId && !(userRole === "admin")) {
      alert("Please login with admin account");
      navigate("/login");
      return;
    }

    loadCategories();
  }, []);

  // Xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Thêm hoặc cập nhật category
  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      alert("Tên danh mục không được để trống!");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/categories/${formData.id}`, formData);
        alert("Cập nhật danh mục thành công!");
      } else {
        const newCategory = {
          id: `c${categories.length + 1}`,
          name: formData.name,
          description: formData.description,
        };
        await axios.post("http://localhost:5000/categories", newCategory);
        alert("Thêm danh mục thành công!");
      }

      setFormData({ id: "", name: "", description: "" });
      setIsEditing(false);
      loadCategories();
    } catch (error) {
      console.error("Lỗi khi lưu danh mục:", error);
      alert("Không thể lưu danh mục!");
    }
  };

  // Sửa
  const handleEdit = (cat) => {
    setFormData(cat);
    setIsEditing(true);
  };

  // Xoá
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xoá danh mục này không?")) {
      await axios.delete(`http://localhost:5000/categories/${id}`);
      alert("Xoá danh mục thành công!");
      loadCategories();
    }
  };

  return (
    <>
      {(userId && (userRole === "admin")) && (
        <div className="shopping-checkout-section ptb-100" style={{ paddingTop: "100px" }}>
          <div className="container">
            <div className="row">
              {/* Cột form bên trái */}
              <div className="col-lg-4 col-md-6">
                <div className="checkout-form-row">
                  <h3 className="heading-medium">
                    {isEditing ? "Cập nhật danh mục" : "Thêm danh mục mới"}
                  </h3>
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-controllar"
                      name="name"
                      placeholder="Tên danh mục"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      className="form-controllar"
                      name="description"
                      placeholder="Mô tả"
                      value={formData.description}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button className="btn btn-default" onClick={handleSubmit}>
                      {isEditing ? "Cập nhật" : "Thêm mới"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Cột bảng danh sách bên phải */}
              <div className="col-lg-8 col-md-6">
                <div className="cart-total-area" style={{ backgroundColor: "white", padding: "20px" }}>
                  <h3 className="heading-medium">Danh sách danh mục</h3>
                  <div className="table-responsive">
                    <table className="shop-table table">
                      <thead>
                        <tr>
                          <th style={{ width: "10%" }}>ID</th>
                          <th style={{ width: "30%" }}>Tên danh mục</th>
                          <th style={{ width: "40%" }}>Mô tả</th>
                          <th style={{ width: "20%" }}>Hành động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {categories.map((cat) => (
                          <tr key={cat.id}>
                            <td>{cat.id}</td>
                            <td>{cat.name}</td>
                            <td>{cat.description}</td>
                            <td>
                              <button
                                className="btn btn-sm btn-warning me-2"
                                onClick={() => handleEdit(cat)}
                              >
                                Sửa
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(cat.id)}
                              >
                                Xoá
                              </button>
                            </td>
                          </tr>
                        ))}
                        {categories.length === 0 && (
                          <tr>
                            <td colSpan="4" className="text-center">
                              Chưa có danh mục nào.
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
        </div>
      )}
    </>
  );
};
