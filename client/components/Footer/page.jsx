"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Footer() {
  const [year, setYear] = useState("");
  const router = useRouter();

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-12">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block text-2xl font-bold text-white sm:text-3xl"
            >
              Fresh<span className="text-emerald-400">Mart</span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400 sm:mt-4">
              Fresh groceries, everyday essentials, and quality products
              delivered straight to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-white sm:mb-5 sm:text-lg">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="transition hover:text-emerald-400">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/products"
                  className="transition hover:text-emerald-400"
                >
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  href="/categories"
                  className="transition hover:text-emerald-400"
                >
                  Categories
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="transition hover:text-emerald-400"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-emerald-400"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-4 text-base font-semibold text-white sm:mb-5 sm:text-lg">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/profile"
                  className="transition hover:text-emerald-400"
                >
                  My Account
                </Link>
              </li>

              <li>
                <Link
                  href="/orders"
                  className="transition hover:text-emerald-400"
                >
                  Track Orders
                </Link>
              </li>

              <li>
                <Link
                  href="/shipping-policy"
                  className="transition hover:text-emerald-400"
                >
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h3 className="mb-4 text-base font-semibold text-white sm:mb-5 sm:text-lg">
              Get In Touch
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <span className="mb-1 block font-medium text-white">
                  Bhakrota
                </span>
                Jaipur, India
              </li>

              <li>
                <span className="mb-1 block font-medium text-white">
                  Email
                </span>
                <a
                  href="mailto:support@example.com"
                  className="break-all transition hover:text-emerald-400"
                >
                  support@example.com
                </a>
              </li>

              <li>
                <span className="mb-1 block font-medium text-white">
                  Phone
                </span>
                <a
                  href="tel:+919876543210"
                  className="transition hover:text-emerald-400"
                >
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 flex flex-col gap-4 border-t border-gray-800 pt-6 text-center text-xs sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:text-sm">

          <p className="text-gray-400">
            © {year} FreshMart. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:justify-end">

            <button
              onClick={() => router.push("/privacy")}
              className="transition hover:text-emerald-400"
            >
              Privacy Policy
            </button>

            <button
              onClick={() => router.push("/terms")}
              className="transition hover:text-emerald-400"
            >
              Terms & Conditions
            </button>

          </div>
        </div>

      </div>
    </footer>
  );
}