
"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import api from "@/axios/api";

const initialFormData = {
  type: "HOME",
  houseNumber: "",
  street: "",
  landmark: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
};

const AddAddressModal = ({
  isOpen,
  onClose,
  onAddressAdded,
  address,
}) => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (address) {
      setFormData({
        type: address.type || "HOME",
        houseNumber: address.houseNumber || "",
        street: address.street || "",
        landmark: address.landmark || "",
        city: address.city || "",
        state: address.state || "",
        country: address.country || "India",
        pincode: address.pincode || "",
      });
    } else {
      setFormData(initialFormData);
    }
  }, [address, isOpen]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      let response;

      if (address) {
        // UPDATE ADDRESS
        response = await api.put(
          `/address/edit-address/${address._id}`,
          formData
        );
      } else {
        // ADD ADDRESS
        response = await api.post(
          "/address/add",
          formData
        );
      }

      toast.success(
        response.data.message ||
          (address
            ? "Address updated successfully"
            : "Address added successfully")
      );

      onAddressAdded();
      onClose();

      setFormData(initialFormData);

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            {address ? "Edit Address" : "Add New Address"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-black"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Address Type */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Address Type
            </label>

            <div className="flex gap-4">
              {["HOME", "WORK", "OTHER"].map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2"
                >
                  <input
                    type="radio"
                    name="type"
                    value={type}
                    checked={formData.type === type}
                    onChange={handleChange}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          {/* House Number & Street */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                House / Flat Number
              </label>

              <input
                type="text"
                name="houseNumber"
                value={formData.houseNumber}
                onChange={handleChange}
                placeholder="House number"
                className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Street / Area
              </label>

              <input
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="Street or area"
                className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
                required
              />
            </div>
          </div>

          {/* Landmark */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Landmark
            </label>

            <input
              type="text"
              name="landmark"
              value={formData.landmark}
              onChange={handleChange}
              placeholder="Nearby landmark (optional)"
              className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
            />
          </div>

          {/* City & State */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                State
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
                className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
                required
              />
            </div>
          </div>

          {/* Country & Pincode */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Country
              </label>

              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Pincode
              </label>

              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Enter pincode"
                className="w-full rounded-lg border p-3 outline-none focus:border-emerald-600"
                required
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-5 py-2.5 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-emerald-700 px-5 py-2.5 text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : address
                  ? "Update Address"
                  : "Save Address"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddAddressModal;
