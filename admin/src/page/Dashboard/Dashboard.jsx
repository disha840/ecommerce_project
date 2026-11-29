
import React, { useEffect, useState } from "react";
import {
  FiUsers,
  FiShoppingBag,
  FiPackage,
  FiMapPin,
  FiRefreshCw,
  FiTrendingUp,
  FiActivity,
} from "react-icons/fi";
import api from "../../api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalStores: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/dashboard/stats");

      setStats({
        totalUsers: response.data.stats?.totalUsers || 0,
        totalOrders: response.data.stats?.totalOrders || 0,
        totalProducts: response.data.stats?.totalProducts || 0,
        totalStores: response.data.stats?.totalStores || 0,
      });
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
      description: "Registered users",
      icon: <FiUsers size={25} />,
      color: "text-blue-700",
      iconBg: "bg-blue-100",
      gradient: "from-blue-50 to-white",
      border: "border-blue-100",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      description: "Orders received",
      icon: <FiShoppingBag size={25} />,
      color: "text-cyan-700",
      iconBg: "bg-cyan-100",
      gradient: "from-cyan-50 to-white",
      border: "border-cyan-100",
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      description: "Products available",
      icon: <FiPackage size={25} />,
      color: "text-purple-700",
      iconBg: "bg-purple-100",
      gradient: "from-purple-50 to-white",
      border: "border-purple-100",
    },
    {
      title: "Total Stores",
      value: stats.totalStores,
      description: "Registered stores",
      icon: <FiMapPin size={25} />,
      color: "text-emerald-700",
      iconBg: "bg-emerald-100",
      gradient: "from-emerald-50 to-white",
      border: "border-emerald-100",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F0FAFC] p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#087F95] p-2 text-white">
              <FiActivity size={21} />
            </div>

            <h1 className="text-2xl font-bold text-[#102A43] md:text-3xl">
              Dashboard
            </h1>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Welcome to QuickKart! Here's your business overview.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#087F95] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#066779] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiRefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Data
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>

          <button
            onClick={fetchDashboardData}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Overview Heading */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#102A43]">
          Business Overview
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          A quick overview of your QuickKart platform.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-2xl border ${card.border} bg-gradient-to-br ${card.gradient} p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
          >
            {/* Decorative Circle */}
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/60 transition duration-300 group-hover:scale-125" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#102A43]">
                    {loading ? (
                      <span className="inline-block h-9 w-20 animate-pulse rounded-md bg-gray-200" />
                    ) : (
                      Number(card.value).toLocaleString("en-IN")
                    )}
                  </h2>
                </div>

                <div
                  className={`rounded-2xl ${card.iconBg} ${card.color} p-4 shadow-sm transition duration-300 group-hover:scale-110`}
                >
                  {card.icon}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-gray-200/70 pt-4">
                <FiTrendingUp
                  size={16}
                  className="text-[#087F95]"
                />
                <p className="text-xs font-medium text-gray-500">
                  {card.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Welcome Section */}
      <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102A43] to-[#087F95] p-6 text-white shadow-md md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold md:text-2xl">
              Welcome to QuickKart
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
              Manage your platform efficiently and keep track of your
              business activities from one place.
            </p>
          </div>

          <div className="hidden rounded-2xl bg-white/10 p-5 sm:block">
            <FiShoppingBag size={42} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
