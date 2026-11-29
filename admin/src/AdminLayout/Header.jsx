

import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingBag,
  Bell,
  ChevronDown,
  User,
  Mail,
  Shield
} from "lucide-react";
import { useSelector } from "react-redux";

const Header = () => {
  const [showProfile, setShowProfile] = useState(false);

  const profileRef = useRef(null);

  const user = useSelector((state) => state.auth.user);

  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();

  // Close popup when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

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
        <div className="relative" ref={profileRef}>

          <button
            type="button"
            onClick={() => setShowProfile((prev) => !prev)}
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
            <div className="absolute right-0 top-14 z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[#D9E8EF] bg-white shadow-xl">

              {/* Profile Header */}
              <div className="bg-[#102A43] p-6 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/20 bg-white text-2xl font-bold text-[#087F95]">
                  {fullName ? fullName.charAt(0).toUpperCase() : "U"}
                </div>

                <h3 className="mt-3 text-lg font-semibold text-white">
                  {fullName || "User"}
                </h3>

                <p className="mt-1 text-sm text-cyan-100">
                  {user?.role?.replaceAll("_", " ") || "No role assigned"}
                </p>

              </div>

              {/* Profile Details */}
              <div className="space-y-4 p-5">

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#829AB1]">
                    Personal Information
                  </p>
                </div>

                {/* Name */}
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#F0FAFC] p-2 text-[#087F95]">
                    <User size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-[#829AB1]">Full Name</p>
                    <p className="text-sm font-semibold text-[#102A43]">
                      {fullName || "Not available"}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#F0FAFC] p-2 text-[#087F95]">
                    <Mail size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#829AB1]">Email Address</p>
                    <p className="break-all text-sm font-semibold text-[#102A43]">
                      {user?.email || "Not available"}
                    </p>
                  </div>
                </div>

                {/* Role */}
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#F0FAFC] p-2 text-[#087F95]">
                    <Shield size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-[#829AB1]">Role</p>
                    <span className="mt-1 inline-block rounded-lg bg-[#D7F2F6] px-3 py-1 text-sm font-semibold capitalize text-[#087F95]">
                      {user?.role?.replaceAll("_", " ") || "Not assigned"}
                    </span>
                  </div>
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
