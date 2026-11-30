

import React, { useEffect, useState } from "react";
import api from "../../api";
import CreateUserForm from "../../components/users/CreateUserForm";
import { useNavigate, Navigate } from "react-router-dom";
import DeleteUserModal from "../../components/users/DeleteUserModel";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiSearch,
  FiPlus,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiMail,
  FiPhone,
  FiShield,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const User = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const permissions = user?.permissions || [];

  const [showModal, setShowModal] = useState(false);
  const [deleteuser, setDelete] = useState(false);
  const [deleteid, setDeleteid] = useState(null);
  const [allusers, setAllUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  async function showAllUsers(page = currentPage, searchValue = search) {
    try {
      let response;

      if (searchValue.trim()) {
        response = await api.get(
          `/api/searched?search=${encodeURIComponent(searchValue)}&page=${page}`
        );
      } else {
        response = await api.get(`/api/allusers?page=${page}`);
      }

      const data = response.data;

      // Agar last page se user delete ho jaye
      if (data.totalPages > 0 && page > data.totalPages) {
        showAllUsers(data.totalPages, searchValue);
        return;
      }

      setAllUsers(data.users);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
      setTotalUsers(data.totalUsers);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  // Search aur pagination
  useEffect(() => {
    const timer = setTimeout(() => {
      showAllUsers(currentPage, search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, currentPage]);

  function handleSearch(event) {
    setSearch(event.target.value);
    setCurrentPage(1);
  }

  function handleView(id) {
    navigate(`/admin/view/${id}`);
  }

  const handleStatusChange = async (id) => {
    try {
      await api.patch(`/api/toggle-status/${id}`);

      toast.success("User status updated successfully!");

      showAllUsers();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update user status!"
      );
      console.log(error.message);
    }
  };

  // PAGE ACCESS
  if (!user?.permissions?.some((permission) => permission.includes("user"))) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="w-full space-y-7">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#087F95]">
          Administration
        </p>
        <h1 className="text-2xl font-bold text-[#102A43] sm:text-3xl">
          User Management
        </h1>
        <p className="mt-2 text-sm text-[#627D98]">
          Manage your users, their roles and account status.
        </p>
      </div>

      {/* User Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {/* Total Users */}
        <div className="group rounded-2xl border border-[#D9E8EF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#627D98]">Total Users</p>
              <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
                {totalUsers}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D7F2F6] text-[#087F95]">
              <FiUsers size={23} />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-[#D9E8EF] pt-4">
            <FiArrowUpRight className="text-[#087F95]" size={17} />
            <p className="text-xs text-[#627D98]">All registered users</p>
          </div>
        </div>

        {/* Active Users */}
        <div className="group rounded-2xl border border-[#D9E8EF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#627D98]">
                Active Users (Current Page)
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
                {allusers.filter((u) => u.status === "ACTIVE").length}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FiUserCheck size={23} />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-[#D9E8EF] pt-4">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <p className="text-xs text-[#627D98]">
              Active accounts on this page
            </p>
          </div>
        </div>

        {/* Inactive Users */}
        <div className="group rounded-2xl border border-[#D9E8EF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#627D98]">
                Inactive Users (Current Page)
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
                {allusers.filter((u) => u.status !== "ACTIVE").length}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <FiUserX size={23} />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-[#D9E8EF] pt-4">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <p className="text-xs text-[#627D98]">
              Inactive accounts on this page
            </p>
          </div>
        </div>
      </div>

      {/* Search Section and Create User Button */}
      <div className="rounded-2xl border border-[#D9E8EF] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <FiSearch
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F95]"
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={handleSearch}
              className="w-full rounded-xl border border-[#D9E8EF] bg-[#F8FCFD] py-3 pl-11 pr-4 text-sm text-[#102A43] outline-none transition placeholder:text-[#94A8B8] focus:border-[#087F95] focus:ring-4 focus:ring-[#22B8CF]/10"
            />
          </div>

          {permissions.includes("users:create") && (
            <button
              onClick={() => {
                setEditUser(null);
                setShowModal(true);
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#087F95] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#066779]"
            >
              <FiPlus size={19} />
              Create User
            </button>
          )}
        </div>
      </div>

      {/* Registered Users */}
      <div className="overflow-hidden rounded-2xl border border-[#D9E8EF] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#D9E8EF] px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Registered Users
            </h2>
            <p className="mt-1 text-sm text-[#627D98]">
              User details and available actions
            </p>
          </div>
          <div className="rounded-xl bg-[#D7F2F6] px-3 py-2 text-sm font-semibold text-[#087F95]">
            {totalUsers} Users
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-left text-sm">
            <thead className="bg-[#F0FAFC]">
              <tr className="text-xs uppercase tracking-wider text-[#627D98]">
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Phone</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {allusers.length > 0 ? (
                allusers.map((u) => (
                  <tr
                    key={u._id}
                    className="border-t border-[#D9E8EF] transition hover:bg-[#F8FCFD]"
                  >
                    {/* User Name */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102A43] text-sm font-bold text-[#8DE3EC]">
                          {u.firstName?.[0] || "U"}
                        </div>
                        <div>
                          <p className="font-semibold text-[#102A43]">
                            {u.firstName} {u.lastName}
                          </p>
                          <p className="mt-1 text-xs text-[#627D98]">
                            Registered user
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-[#627D98]">
                        <FiMail size={15} className="shrink-0 text-[#087F95]" />
                        {u.email}
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-[#627D98]">
                        <FiPhone
                          size={15}
                          className="shrink-0 text-[#087F95]"
                        />
                        {u.phone}
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 rounded-lg bg-[#D7F2F6] px-3 py-2 text-xs font-semibold text-[#087F95]">
                        <FiShield size={14} />
                        {u.role?.name || "No Role"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      {permissions.includes("users:update") && (
                        <button
                          onClick={() => handleStatusChange(u._id)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                            u.status === "ACTIVE"
                              ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                              : "bg-red-50 text-red-600 hover:bg-red-100"
                          }`}
                        >
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current" />
                          {u.status}
                        </button>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {permissions.includes("users:read") && (
                          <button
                            title="View User"
                            onClick={() => handleView(u._id)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D7F2F6] text-[#087F95] transition hover:bg-[#B8EAF0]"
                          >
                            <FiEye size={17} />
                          </button>
                        )}

                        {permissions.includes("users:update") && (
                          <button
                            title="Edit User"
                            onClick={() => {
                              setEditUser(u);
                              setShowModal(true);
                            }}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700 transition hover:bg-amber-100"
                          >
                            <FiEdit2 size={16} />
                          </button>
                        )}

                        {permissions.includes("users:delete") && (
                          <button
                            title="Delete User"
                            onClick={() => {
                              setDelete(true);
                              setDeleteid(u._id);
                            }}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-14 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D7F2F6] text-[#087F95]">
                      <FiUsers size={27} />
                    </div>
                    <h3 className="mt-4 font-semibold text-[#102A43]">
                      No users found
                    </h3>
                    <p className="mt-1 text-sm text-[#627D98]">
                      Try another search or create a new user.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-4 border-t border-[#D9E8EF] bg-[#F8FCFD] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-[#627D98]">
            Showing {allusers.length > 0 ? (currentPage - 1) * 5 + 1 : 0}
            {" - "}
            {(currentPage - 1) * 5 + allusers.length}
            {" of "}
            {totalUsers} users
          </p>

          <div className="flex items-center justify-center gap-2">
            {/* PREVIOUS */}
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9E8EF] bg-white text-[#087F95] transition hover:bg-[#D7F2F6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                    currentPage === pageNumber
                      ? "bg-[#087F95] text-white"
                      : "border border-[#D9E8EF] bg-white text-[#087F95] hover:bg-[#D7F2F6]"
                  }`}
                >
                  {pageNumber}
                </button>
              )
            )}

            {/* NEXT */}
            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9E8EF] bg-white text-[#087F95] transition hover:bg-[#D7F2F6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Create / Edit User Modal */}
      {showModal && (
        <CreateUserForm
          onClose={() => setShowModal(false)}
          editData={editUser}
          onCreated={() => {
            setShowModal(false);
            showAllUsers();
          }}
        />
      )}

      {/* Delete User Modal */}
      {deleteuser && (
        <DeleteUserModal
          userId={deleteid}
          onClose={() => setDelete(false)}
          onDeleted={() => {
            setDelete(false);
            toast.success("User deleted successfully!");
            showAllUsers();
          }}
        />
      )}
    </div>
  );
};

export default User;
