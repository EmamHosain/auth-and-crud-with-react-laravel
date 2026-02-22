import { useState } from "react";
import { addProduct } from "../../services/product-service";
import { NavLink, useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    status: "1",
    image: null,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setForm({ ...form, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({
        ...form,
        [name]: files ? files[0] : value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("status", form.status);
    formData.append("image", form.image);

    try {
      await addProduct(formData);
      navigate("/auth/all-product");
    } catch (error) {
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <div className="flex">
        <h2 className="text-xl font-bold mb-4">Add Product</h2>
        <NavLink to="/auth/all-product"></NavLink>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-3">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name[0]}</p>
          )}
        </div>

        <div className="mb-3">
          <input
            type="number"
            name="price"
            placeholder="Price"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />
          {errors.price && (
            <p className="text-red-500 text-sm mt-1">{errors.price[0]}</p>
          )}
        </div>

        <div className="mb-3">
          <select
            name="status"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          >
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-sm mt-1">{errors.status[0]}</p>
          )}
        </div>

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-32 h-32 object-cover rounded border"
          />
        )}

        <div className="mb-3">
          <input
            type="file"
            name="image"
            accept="image/*"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />
          {errors.image && (
            <p className="text-red-500 text-sm mt-1">{errors.image[0]}</p>
          )}
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          {loading ? "Loading..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
