import React, { useEffect, useState } from "react";
import axios from "axios";

export const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    price: "",
    stock: "",
    image: "",
    description: "",
    categoryId: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  // Lấy danh sách sản phẩm và danh mục
  const loadProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  const loadCategories = async () => {
    const res = await axios.get("http://localhost:5000/categories");
    setCategories(res.data);
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  // Xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Thêm hoặc cập nhật sản phẩm
  const handleSubmit = async () => {
    if (!formData.name.trim() || !formData.price || !formData.categoryId) {
      alert("Vui lòng nhập đầy đủ tên, giá và chọn danh mục!");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/products/${formData.id}`, formData);
        alert("Cập nhật sản phẩm thành công!");
      } else {
        const newProduct = {
          ...formData,
          id: `p${products.length + 1}`,
          price: Number(formData.price),
          stock: Number(formData.stock),
        };
        await axios.post("http://localhost:5000/products", newProduct);
        alert("Thêm sản phẩm thành công!");
      }

      setFormData({
        id: "",
        name: "",
        price: "",
        stock: "",
        image: "",
        description: "",
        categoryId: "",
      });
      setIsEditing(false);
      loadProducts();
    } catch (error) {
      console.error("Lỗi khi lưu sản phẩm:", error);
      alert("Không thể lưu sản phẩm!");
    }
  };

  // Sửa
  const handleEdit = (product) => {
    setFormData(product);
    setIsEditing(true);
  };

  // Xoá
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xoá sản phẩm này không?")) {
      await axios.delete(`http://localhost:5000/products/${id}`);
      alert("Xoá sản phẩm thành công!");
      loadProducts();
    }
  };

  return (
    <div className="shopping-checkout-section ptb-100" style={{ paddingTop: "100px" }}>
      <div className="container">
        <div className="row">
          {/* Form thêm/sửa sản phẩm */}
          <div className="col-lg-4 col-md-6">
            <div className="checkout-form-row">
              <h3 className="heading-medium">{isEditing ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}</h3>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Tên sản phẩm"
                  className="form-controllar"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  name="price"
                  placeholder="Giá (VNĐ)"
                  className="form-controllar"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  name="stock"
                  placeholder="Tồn kho"
                  className="form-controllar"
                  value={formData.stock}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="image"
                  placeholder="Đường dẫn ảnh"
                  className="form-controllar"
                  value={formData.image}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <textarea
                  name="description"
                  placeholder="Mô tả sản phẩm"
                  className="form-controllar"
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="form-group">
                <select
                  name="categoryId"
                  className="form-controllar"
                  value={formData.categoryId}
                  onChange={handleChange}
                >
                  <option value="">Chọn danh mục</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="text-center">
                <button className="btn btn-default" onClick={handleSubmit}>
                  {isEditing ? "Cập nhật" : "Thêm mới"}
                </button>
              </div>
            </div>
          </div>

          {/* Danh sách sản phẩm */}
          <div className="col-lg-8 col-md-6">
            <div className="cart-total-area" style={{ backgroundColor: "white", padding: "20px" }}>
              <h3 className="heading-medium">Danh sách sản phẩm</h3>
              <table className="shop-table table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Giá</th>
                    <th>Tồn kho</th>
                    <th>Danh mục</th>
                    <th>Ảnh</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.name}</td>
                      <td>{p.price.toLocaleString()}₫</td>
                      <td>{p.stock}</td>
                      <td>{p.categoryId}</td>
                      <td>
                        <img
                          src={p.image}
                          alt={p.name}
                          style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "10px" }}
                        />
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(p)}>
                          Sửa
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>
                          Xoá
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center">
                        Chưa có sản phẩm nào.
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
  );
};
