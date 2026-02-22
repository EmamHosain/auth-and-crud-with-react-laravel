import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct, updateProduct } from "../../services/product-service";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    status: "1",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const res = await getProduct(id);
      const product = res.data.product;

      setForm({
        name: product.name,
        price: product.price,
        status: product.status,
        image: null,
      });

      setPreview(product.image); // backend should return full image URL
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setForm({ ...form, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("status", form.status);

    // only send image if changed
    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      await updateProduct(id, formData);
      navigate("/auth/all-product");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Edit Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <input
          type="text"
          name="name"
          value={form.name}
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        {/* Price */}
        <input
          type="number"
          name="price"
          value={form.price}
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        {/* Status */}
        <select
          name="status"
          value={form.status}
          className="w-full border p-2 rounded"
          onChange={handleChange}
        >
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </select>

        {/* Image */}
        <input
          type="file"
          name="image"
          accept="image/*"
          className="w-full border p-2 rounded"
          onChange={handleChange}
        />

       
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-32 h-32 object-cover rounded border"
          />
        )}

        {/* Submit */}
        <button
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded
                     hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
}
