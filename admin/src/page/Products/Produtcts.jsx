
import React, { useEffect, useState } from "react";
import AddProduct from "../../components/Products/AddProduct";
import api from "../../api";
import { useNavigate, Navigate } from "react-router-dom";
import DeleteProductModal from "../../components/Products/DeleteProduct";
import { useSelector } from "react-redux";
import {
  FiEye,
  FiEdit2,
  FiTrash2,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const Product = () => {
  const user = useSelector((state) => state.auth.user);
  const permissions = user?.permissions || [];

  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [editPro, setEditProduct] = useState(false);
  const [productInfo, setProductInfo] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const limit = 5;

  const navigate = useNavigate();

  // GET PRODUCTS WITH PAGINATION
  async function getProducts(page = 1) {
    try {
      setErrorMessage("");

      const response = await api.get(
        `/products/showproducts?page=${page}&limit=${limit}`
      );

      const productList =
        response.data.products ||
        response.data.product ||
        response.data.data ||
        [];

      const pagination = response.data.pagination || {};

      const total = pagination.totalProducts ?? productList.length;
      const pages = Math.max(1, pagination.totalPages || 1);

      // If current page becomes empty after deleting the last product,
      // fetch the previous available page.
      if (page > pages && total > 0) {
        await getProducts(pages);
        return;
      }

      setProducts(Array.isArray(productList) ? productList : []);
      setTotalProducts(total);
      setTotalPages(pages);
      setCurrentPage(Math.min(page, pages));

    } catch (error) {
      console.log("Get products error:", error);

      setErrorMessage(
        error.response?.data?.message || "Failed to fetch products."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts(1);
  }, []);

  // CHANGE PRODUCT STATUS
  const handleStatusChange = async (id) => {
    try {
      await api.patch(`/products/change-status/${id}`);
      getProducts(currentPage);
    } catch (error) {
      console.log("Change product status error:", error.message);
    }
  };

  // PAGINATION HANDLERS
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      getProducts(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      getProducts(currentPage + 1);
    }
  };

  function getName(value) {
    if (!value) return "-";

    if (typeof value === "object") {
      return value.name || "-";
    }

    return value;
  }

  const filteredProducts = products.filter((product) =>
    (product.name || "")
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  const activeProducts = products.filter(
    (product) => product.isActive === true
  ).length;

  const inactiveProducts = products.length - activeProducts;

  function viewHandler(id) {
    navigate(`/admin/viewproduct/${id}`);
  }

  // PAGE ACCESS
  if (!user?.permissions?.some((permission) => permission.includes("products"))) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F0FAFC] p-6 text-[#102A43]">

      {/* Add Product Modal */}
      {showModal && (
        <AddProduct
          onClose={() => setShowModal(false)}
          onCreated={() => getProducts(1)}
        />
      )}

      {/* Delete Product Modal */}
      {showDelete && (
        <DeleteProductModal
          productId={deleteId}
          onClose={() => {
            setShowDelete(false);
            setDeleteId(null);
          }}
          onDeleted={() => getProducts(currentPage)}
        />
      )}

      {/* Edit Product Modal */}
      {editPro && (
        <AddProduct
          onClose={() => {
            setEditProduct(false);
            setProductInfo(null);
          }}
          product={productInfo}
          onCreated={async () => {
            await getProducts(currentPage);
            setEditProduct(false);
            setProductInfo(null);
          }}
        />
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <p className="mt-1 text-sm text-[#627D98]">
          Manage all your store products
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          { title: "Total Products", count: totalProducts },
          { title: "Active Products", count: activeProducts },
          { title: "Inactive Products", count: inactiveProducts },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#D9E8EF] bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-[#627D98]">{item.title}</p>
            <h2 className="mt-2 text-3xl font-bold">{item.count}</h2>
          </div>
        ))}
      </div>

      {/* Search and Add */}
      <div className="mb-5 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-[#D9E8EF] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search product by name..."
          className="w-full max-w-md rounded-xl border border-[#D9E8EF] bg-[#F8FCFD] px-4 py-3 text-sm outline-none focus:border-[#22B8CF] focus:ring-2 focus:ring-[#D7F2F6]"
        />

        {permissions.includes("products:create") && (
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="rounded-xl bg-[#087F95] px-5 py-3 text-sm font-medium text-white hover:bg-[#066779]"
          >
            + Add Product
          </button>
        )}
      </div>

      {/* Product Table */}
      <div className="overflow-hidden rounded-2xl border border-[#D9E8EF] bg-white shadow-sm">
        <div className="border-b border-[#D9E8EF] p-5">
          <h2 className="text-lg font-semibold">All Products</h2>
          <p className="mt-1 text-sm text-[#627D98]">
            {filteredProducts.length} product(s) found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#EAF7FA]">
              <tr>
                {[
                  "Product",
                  "Category",
                  "Subcategory",
                  "Brand",
                  "Unit",
                  "Featured",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap px-5 py-4 font-semibold"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-16 text-center text-[#627D98]"
                  >
                    Loading products...
                  </td>
                </tr>
              ) : errorMessage ? (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <p className="mb-4 text-[#087F95]">{errorMessage}</p>

                    <button
                      type="button"
                      onClick={() => getProducts(currentPage)}
                      className="rounded-lg bg-[#087F95] px-4 py-2 text-white hover:bg-[#066779]"
                    >
                      Try Again
                    </button>
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-5 py-16 text-center">
                    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D7F2F6] text-3xl">
                      📦
                    </div>

                    <h3 className="font-semibold">
                      {search ? "No Matching Products" : "No Products Found"}
                    </h3>

                    <p className="mt-1 text-sm text-[#627D98]">
                      {search
                        ? "Try another product name."
                        : "Add your first product to get started."}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product, index) => (
                  <tr
                    key={product._id || index}
                    className="border-t border-[#D9E8EF] hover:bg-[#F8FCFD]"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium">
                      {product.name || "-"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      {getName(product.category)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      {getName(product.subcategory)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      {getName(product.brand)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      {product.unit || "-"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          product.isFeatured
                            ? "bg-[#D7F2F6] text-[#087F95]"
                            : "bg-[#F0FAFC] text-[#627D98]"
                        }`}
                      >
                        {product.isFeatured ? "Yes" : "No"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <button
                        type="button"
                        disabled={!permissions.includes("products:update")}
                        onClick={() => handleStatusChange(product._id)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          product.isActive
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        {permissions.includes("products:read") && (
                          <button
                            type="button"
                            title="View Product"
                            onClick={() => viewHandler(product._id)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <FiEye size={18} />
                          </button>
                        )}

                        {permissions.includes("products:update") && (
                          <button
                            type="button"
                            title="Edit Product"
                            onClick={() => {
                              setEditProduct(true);
                              setProductInfo(product);
                            }}
                            className="text-green-600 hover:text-green-800"
                          >
                            <FiEdit2 size={18} />
                          </button>
                        )}

                        {permissions.includes("products:delete") && (
                          <button
                            type="button"
                            title="Delete Product"
                            onClick={() => {
                              setShowDelete(true);
                              setDeleteId(product._id);
                            }}
                            className="text-red-600 hover:text-red-800"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        )}

                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION - SAME AS BRAND */}
        {totalProducts > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D9E8EF] px-5 py-4 sm:flex-row">
            <p className="text-sm text-[#627D98]">
              Showing{" "}
              {(currentPage - 1) * limit + 1}
              {" - "}
              {Math.min(currentPage * limit, totalProducts)}
              {" of "}
              {totalProducts} products
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                title="Previous Page"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D9E8EF] bg-white text-[#087F95] transition hover:bg-[#D7F2F6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={22} />
              </button>

              <span className="rounded-lg bg-[#EAF7FA] px-4 py-2 text-sm font-semibold text-[#087F95]">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                title="Next Page"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D9E8EF] bg-white text-[#087F95] transition hover:bg-[#D7F2F6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight size={22} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
