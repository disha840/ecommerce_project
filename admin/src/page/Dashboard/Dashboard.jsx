
import React, { useEffect, useState } from "react";
import {
  FiUsers,
  FiShoppingBag,
  FiPackage,
  FiMapPin,
  FiRefreshCw,
} from "react-icons/fi";
import api from "../../api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalStores: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/dashboard/stats");

      setStats(response.data.stats || {});
      setRecentOrders(response.data.recentOrders || []);
    } catch (error) {
      console.log("Dashboard error:", error);
      setError(
        error.response?.data?.message || "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <FiUsers size={24} />,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: <FiShoppingBag size={24} />,
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: <FiPackage size={24} />,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Total Stores",
      value: stats.totalStores,
      icon: <FiMapPin size={24} />,
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "placed":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#F0FAFC] p-4 md:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#102A43]">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's what's happening with your QuickKart store.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#087F95] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#066779] disabled:opacity-60"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button
            onClick={fetchDashboardData}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className="rounded-xl border border-[#D9E8EF] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
                  {loading ? "..." : card.value ?? 0}
                </h2>
              </div>

              <div className={`rounded-xl p-4 ${card.color}`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="overflow-hidden rounded-xl border border-[#D9E8EF] bg-white shadow-sm">
        <div className="border-b border-[#D9E8EF] px-5 py-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Recent Orders
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest 5 orders received
          </p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">
            Loading orders...
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            No recent orders found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-[#F0FAFC] text-sm text-[#102A43]">
                <tr>
                  <th className="px-5 py-4 font-semibold">Order ID</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Store</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-[#F8FCFD]"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-[#087F95]">
                      {order.orderNumber || order._id?.slice(-8)}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {order.user
                        ? `${order.user.firstName || ""} ${order.user.lastName || ""}`.trim() || "Customer"
                        : "Customer"}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {order.store?.name || "-"}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                      {formatAmount(order.totalAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          order.orderStatus
                        )}`}
                      >
                        {order.orderStatus || "Pending"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
