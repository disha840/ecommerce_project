
import React, { useState } from "react";
import {
  ShoppingBag,
  Bell,
  ChevronDown,
  User,
  Mail,
  Shield
} from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [showProfile, setShowProfile] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();

  return (
    <header className="flex items-center justify-between gap-4 border-b border-[#D9E8EF] bg-white px-4 py-3 text-[#102A43] shadow-sm sm:px-6">

      {/* Logo */}
      <div className="flex shrink-0 items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D7F2F6] text-[#087F95]">
          <ShoppingBag size={23} strokeWidth={1.8} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#102A43]">
            MyStore
          </h1>
          <p className="text-[10px] font-semibold tracking-[3px] text-[#087F95]">
            ADMIN PANEL
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-5">

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2 text-[#486581] transition-colors hover:bg-[#F0FAFC] hover:text-[#087F95]"
        >
          <Bell size={22} strokeWidth={1.8} />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#22B8CF]" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-[#F0FAFC] sm:gap-3"
          >
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#102A43]">
                {fullName || "User"}
              </p>
              <p className="text-xs text-[#627D98] capitalize">
                {user?.role?.replaceAll("_", " ") || "Admin"}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D7F2F6] bg-[#102A43] font-semibold text-white">
              {fullName ? fullName.charAt(0).toUpperCase() : "U"}
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-[#087F95] transition-transform sm:block ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Popup */}
          {showProfile && (
            <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-xl border border-[#D9E8EF] bg-white shadow-lg">

              <div className="bg-[#102A43] p-5 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl font-bold text-[#087F95]">
                  {fullName ? fullName.charAt(0).toUpperCase() : "U"}
                </div>

                <h3 className="mt-2 font-semibold text-white">
                  {fullName || "User"}
                </h3>

                <p className="text-xs text-cyan-100">
                  {user?.email || "Email not available"}
                </p>
              </div>

              <div className="space-y-3 p-4">
                <div className="flex items-center gap-3 text-sm text-[#486581]">
                  <Mail size={17} className="text-[#087F95]" />
                  <span className="break-all">{user?.email || "No email"}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#486581]">
                  <Shield size={17} className="text-[#087F95]" />
                  <span className="capitalize">
                    {user?.role?.replaceAll("_", " ") || "No role"}
                  </span>
                </div>

                <div className="border-t border-[#D9E8EF] pt-3">
                  <button
                    onClick={() => {
                      setShowProfile(false);
                      navigate("/profile");
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#087F95] transition-colors hover:bg-[#F0FAFC]"
                  >
                    <User size={18} />
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;
