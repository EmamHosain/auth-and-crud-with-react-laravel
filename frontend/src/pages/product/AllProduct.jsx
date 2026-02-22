import { useEffect, useState } from "react";
import { getAllProducts, deleteProduct } from "../../services/product-service";
import { NavLink, Link } from "react-router-dom";

export default function AllProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await deleteProduct(id);
      await fetchProducts(currentPage);
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage]);

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts(currentPage);
      setProducts(res.data.data);
      setCurrentPage(res.data.meta.current_page);
      setLastPage(res.data.meta.last_page);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-4 text-white">All Products</h1>
        <Link to="/auth/add-product" className="text-white">
          Add Product
        </Link>
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                #
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                Image
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                Price
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                Created
              </th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 border">{index + 1}</td>
                  <td className="px-4 py-2 border font-medium">
                    <img
                      src={product.image}
                      alt=""
                      className=" object-cover rounded-md"
                      width={100}
                      height={50}
                    />
                  </td>

                  <td className="px-4 py-2 border font-medium">
                    {product.name}
                  </td>
                  <td className="px-4 py-2 border">৳{product.price}</td>
                  <td className="px-4 py-2 border">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold
                        ${
                          product.status == "1"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                    >
                      {product.status == 1 ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-2 border text-sm text-gray-600">
                    {new Date(product.created_at).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-2 border text-sm text-gray-600">
                    <div className="flex gap-2">
                      <Link
                        to={`/auth/edit-product/${product.id}`}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded
               hover:bg-blue-700 focus:outline-none focus:ring-2
               focus:ring-blue-400 transition"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded
             hover:bg-red-700 focus:outline-none focus:ring-2
             focus:ring-red-400 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-4 p-5">
          <p className="text-sm text-gray-600">
            Page {currentPage} of {lastPage}
          </p>

          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1 border rounded
                 disabled:opacity-50 hover:bg-gray-100"
            >
              Prev
            </button>

            <button
              disabled={currentPage === lastPage}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1 border rounded
                 disabled:opacity-50 hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
