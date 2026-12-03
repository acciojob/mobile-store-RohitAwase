import React, { useState } from "react";
import { Link } from "react-router-dom";

function Admin({
  products,
  addProduct,
  updateProduct,
  deleteProduct
}) {
  const emptyForm = {
    name: "",
    description: "",
    image: "",
    price: ""
  };

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.image.trim() ||
      formData.price === "" ||
      Number(formData.price) <= 0
    ) {
      alert("Please fill all fields correctly.");
      return;
    }

    if (editingId !== null) {
      updateProduct({
        ...formData,
        id: editingId,
        price: Number(formData.price)
      });

      setEditingId(null);
    } else {
      addProduct({
        ...formData,
        price: Number(formData.price)
      });
    }

    setFormData(emptyForm);
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      description: product.description,
      image: product.image,
      price: product.price
    });

    window.scrollTo(0, 0);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <div className="container">
      <h1>Admin Panel</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <h2>
          {editingId !== null ? "Edit Product" : "Add New Product"}
        </h2>

        <input
          className="form-control"
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control"
          name="description"
          placeholder="Product Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          className="form-control"
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <input
          className="form-control"
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          min="1"
          required
        />

        <button type="submit" className="btn">
          {editingId !== null ? "Save Changes" : "Add Product"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            className="btn"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Available Products ({products.length})</h2>

      <div className="admin-list">
        {products.map((product) => (
          <div className="admin-item" key={product.id}>
            <div>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <Link to={`/products/${product.id}`}>
                View Details
              </Link>
            </div>

            <button
              className="float-right delete-btn"
              onClick={() => deleteProduct(product.id)}
            >
              Delete
            </button>

            <button
              className="float-right edit-btn"
              onClick={() => handleEdit(product)}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
