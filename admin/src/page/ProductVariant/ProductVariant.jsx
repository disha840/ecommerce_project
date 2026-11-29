

import { Navigate, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  FiSearch,
  FiPlus,
  FiPackage,
  FiDollarSign,
  FiTag,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { toast } from "react-toastify";

import AddVariant from "../../components/ProductVariant/AddVariant";
import api from "../../api";
import DeleteVariantModal from "../../components/ProductVariant/DeleteVariant";

function ProductVariant() {
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const permissions = user?.permissions || [];

  const [showModal, setShowModal] = useState(false);
  const [variants, setVariants] = useState([]);
  const [deletemodal, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalVariants, setTotalVariants] = useState(0);

  const limit = 5;

  // GET PRODUCT VARIANTS WITH SEARCH AND PAGINATION
  const getProductVariants = async (
    page = currentPage,
    searchValue = searchQuery
  ) => {
    try {
      setLoading(true);

      let response;

      // SEARCH API
      if (searchValue.trim()) {
        response = await api.get("/productvariant/search-variant", {
          params: {
            search: searchValue,
            page,
            limit,
          },
        });
      }
      // NORMAL API
      else {
        response = await api.get(
          `/productvariant/getproductvariants?page=${page}&limit=${limit}`
        );
      }

      const variantList = response.data.variants || [];
      const pagination = response.data.pagination || {};

      const total = pagination.totalVariants ?? variantList.length;
      const pages = Math.max(1, pagination.totalPages || 1);

      // LAST PAGE CHECK
      if (page > pages && total > 0) {
        await getProductVariants(pages, searchValue);
        return;
      }

      setVariants(variantList);
      setTotalVariants(total);
      setTotalPages(pages);
      setCurrentPage(Math.min(page, pages));

    } catch (error) {
      console.log("Get variants error:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to fetch product variants"
      );
    } finally {
      setLoading(false);
    }
  };

  // SEARCH + PAGINATION API CALL
  useEffect(() => {
    const timer = setTimeout(() => {
      getProductVariants(currentPage, searchQuery);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery, currentPage]);

  // SEARCH HANDLER
  function handleSearch(e) {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  }

  // PAGINATION HANDLERS
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // ADD VARIANT
  function handleAdd() {
    setSelectedVariant(null);
    setShowModal(true);
  }

  // EDIT VARIANT
  function handleEdit(variant) {
    setSelectedVariant(variant);
    setShowModal(true);
  }

  // CLOSE MODAL
  function handleClose() {
    setShowModal(false);
    setSelectedVariant(null);
    getProductVariants(currentPage, searchQuery);
  }

  // CHANGE VARIANT STATUS
  const handleStatusChange = async (id) => {
    try {
      const response = await api.patch(
        `/productvariant/change-status/${id}`
      );

      toast.success(response.data.message);

      await getProductVariants(currentPage, searchQuery);
    } catch (error) {
      console.log("Status change error:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to update variant status"
      );
    }
  };

  // STATISTICS
  const activeVariants = variants.filter(
    (variant) => variant.status === "ACTIVE"
  ).length;

  const totalSellingPrice = variants.reduce(
    (total, variant) =>
      total + Number(variant.sellingPrice || 0),
    0
  );

  // BACKEND SEARCH RESULTS
  const filteredVariants = variants;

  // PAGE ACCESS
  if (
    !permissions.some((permission) =>
      permission.includes("product-variant")
    )
  ) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F0FAFC] p-6 text-[#102A43]">

      {/* Add / Edit Modal */}
      {showModal && (
        <AddVariant
          variant={selectedVariant}
          onClose={handleClose}
        />
      )}

      {/* Delete Modal */}
      {deletemodal && permissions.includes("product-variant:delete") && (
        <DeleteVariantModal
          variantId={deleteId}
          onClose={() => {
            setShowDelete(false);
            setDeleteId(null);
          }}
          onDeleted={() => {
            const nextPage =
              variants.length === 1 && currentPage > 1
                ? currentPage - 1
                : currentPage;

            setShowDelete(false);
            setDeleteId(null);
            getProductVariants(nextPage, searchQuery);
          }}
        />
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#102A43]">
          Product Variants
        </h1>

        <p className="mt-1 text-sm text-[#627D98]">
          Manage your product variants.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Total Variants */}
        <div className="rounded-xl border border-[#D9E8EF] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#627D98]">
                Total Variants
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#102A43]">
                {totalVariants}
              </h2>
            </div>

            <div className="rounded-lg bg-[#D7F2F6] p-3 text-[#087F95]">
              <FiPackage size={22} />
            </div>
          </div>
        </div>

        {/* Active Variants */}
        <div className="rounded-xl border border-[#D9E8EF] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#627D98]">
                Active Variants (Current Page)
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#087F95]">
                {activeVariants}
              </h2>
            </div>

            <div className="rounded-lg bg-[#D7F2F6] p-3 text-[#087F95]">
              <FiTag size={22} />
            </div>
          </div>
        </div>

        {/* Total Selling Price */}
        <div className="rounded-xl border border-[#D9E8EF] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#627D98]">
                Total Selling Price (Current Page)
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#102A43]">
                ₹{totalSellingPrice}
              </h2>
            </div>

            <div className="rounded-lg bg-[#D7F2F6] p-3 text-[#087F95]">
              <FiDollarSign size={22} />
            </div>
          </div>
        </div>

      </div>

      {/* Search and Add Variant */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-[#D9E8EF] bg-white p-4 sm:flex-row sm:items-center">

        <div className="relative w-full sm:flex-1">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#627D98]"
            size={18}
          />

          <input
            type="text"
            placeholder="Search variants by name, product or SKU..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full rounded-lg border border-[#D9E8EF] bg-[#F8FCFD] py-3 pl-10 pr-4 text-sm text-[#102A43] outline-none placeholder:text-[#627D98] focus:border-[#22B8CF] focus:ring-2 focus:ring-[#22B8CF]/20"
          />
        </div>

        {permissions.includes("product-variant:create") && (
          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#087F95] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#066779]"
          >
            <FiPlus size={18} />
            Add Variant
          </button>
        )}

      </div>

      {/* Variants Table */}
      <div className="overflow-hidden rounded-xl border border-[#D9E8EF] bg-white">

        <div className="border-b border-[#D9E8EF] px-5 py-4">
          <h2 className="font-semibold text-[#102A43]">
            All Product Variants
          </h2>

          <p className="mt-1 text-xs text-[#627D98]">
            {filteredVariants.length} variant(s) found on this page
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-[#EAF7FA] text-[#102A43]">
              <tr>
                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  Variant
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  Product
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  SKU
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  Unit
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  MRP
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  Selling Price
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  Status
                </th>

                <th className="whitespace-nowrap px-5 py-4 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-5 py-16 text-center text-[#627D98]">
                    Loading variants...
                  </td>
                </tr>
              ) : filteredVariants.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-3 rounded-full bg-[#D7F2F6] p-4 text-[#087F95]">
                        <FiPackage size={28} />
                      </div>

                      <h3 className="font-semibold text-[#102A43]">
                        {searchQuery
                          ? "No Matching Variants"
                          : "No variants to display"}
                      </h3>

                      <p className="mt-1 text-sm text-[#627D98]">
                        {searchQuery
                          ? "Try another variant name, product name or SKU."
                          : "Product variants will appear here."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredVariants.map((variant) => (
                  <tr
                    key={variant._id}
                    className="border-t border-[#D9E8EF] transition hover:bg-[#F8FCFD]"
                  >

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-[#102A43]">
                      {variant.name}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#627D98]">
                      {variant.product?.name || "N/A"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#627D98]">
                      {variant.sku || "N/A"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#627D98]">
                      {variant.unitValue} {variant.unit}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#102A43]">
                      ₹{variant.mrp}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#087F95]">
                      ₹{variant.sellingPrice}
                    </td>

                    {/* Status */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <button
                        type="button"
                        disabled={!permissions.includes("product-variant:update")}
                        onClick={() => handleStatusChange(variant._id)}
                        title={
                          variant.status === "ACTIVE"
                            ? "Click to deactivate"
                            : "Click to activate"
                        }
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          variant.status === "ACTIVE"
                            ? "bg-[#D7F2F6] text-[#087F95] hover:bg-red-100 hover:text-red-600"
                            : "bg-[#EAF7FA] text-[#627D98] hover:bg-green-100 hover:text-green-600"
                        }`}
                      >
                        {variant.status}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2">

                        {permissions.includes("product-variant:read") && (
                          <button
                            type="button"
                            title="View Variant"
                            onClick={() =>
                              navigate(`/admin/viewvariant/${variant._id}`)
                            }
                            className="rounded-lg border border-[#D9E8EF] p-2 text-[#087F95] transition hover:bg-[#D7F2F6]"
                          >
                            <FiEye size={17} />
                          </button>
                        )}

                        {permissions.includes("product-variant:update") && (
                          <button
                            type="button"
                            title="Edit Variant"
                            onClick={() => handleEdit(variant)}
                            className="rounded-lg border border-[#D9E8EF] p-2 text-[#087F95] transition hover:bg-[#D7F2F6]"
                          >
                            <FiEdit2 size={17} />
                          </button>
                        )}

                        {permissions.includes("product-variant:delete") && (
                          <button
                            type="button"
                            title="Delete Variant"
                            className="rounded-lg border border-[#D9E8EF] p-2 text-[#627D98] transition hover:bg-[#EAF7FA] hover:text-[#102A43]"
                            onClick={() => {
                              setShowDelete(true);
                              setDeleteId(variant._id);
                            }}
                          >
                            <FiTrash2 size={17} />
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

        {/* PAGINATION */}
        {totalVariants > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D9E8EF] px-5 py-4 sm:flex-row">

            <p className="text-sm text-[#627D98]">
              Showing{" "}
              {(currentPage - 1) * limit + 1}
              {" - "}
              {Math.min(currentPage * limit, totalVariants)}
              {" of "}
              {totalVariants} variants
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
}

export default ProductVariant;
