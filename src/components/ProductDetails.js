import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails({ products, updateProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState(
    product || {
      name: "",
      price: "",
      description: "",
      image: ""
    }
  );

  if (!product) {
    return (
      <div className="container">
        <h2>Product Not Found</h2>
        <button 
        className="btn" 
        onClick={() => navigate("/")}>
            Back
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    updateProduct({
      ...formData,
      id: product.id,
      price: Number(formData.price)
    });

    setEditing(false);
  };

  return (
    <div className="container details-container">
      <button
        className="btn"
        onClick={() => navigate("/")}
      >
        Back
      </button>

      <div className="product-details">
        <img src={product.image} alt={product.name} />

        <div>
          <h1>{product.name}</h1>
          <h2>₹{product.price}</h2>
          <p>{product.description}</p>

          <button
            className="btn"
            onClick={() => setEditing(!editing)}
          >
            {editing ? "Cancel Edit" : "Edit Product"}
          </button>
        </div>
      </div>

      {editing && (
        <div className="edit-form">
          <h2>Edit Product</h2>

          <input
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Product Name"
          />

          <input
            className="form-control"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
          />

          <textarea
            className="form-control"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
          />

          <input
            className="form-control"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
          />

          <button className="btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
