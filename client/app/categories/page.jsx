
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import api from "@/axios/api"

export default function CategoriesPage() {

    const router = useRouter();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    const store = useSelector((state) => state.store.selectedStore);

    // COMPONENT MOUNT
    useEffect(() => {
        setMounted(true);
    }, []);

    // FETCH STORE WISE CATEGORIES
    const getCategories = async () => {
        try {
            if (!store?._id) {
                setCategories([]);
                return;
            }

            setLoading(true);

            const response = await api.get(
                `/inventory/store-categories/${store._id}`
            );

            const data = response.data;

            if (data.success && Array.isArray(data.categories)) {
                setCategories(data.categories);
            } else {
                setCategories([]);
            }

        } catch (error) {
            setCategories([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (mounted) {
            getCategories();
        }
    }, [store?._id, mounted]);

    // CATEGORY CLICK
    const handleCategoryClick = (category) => {
        router.push(`/categories/${category.slug}`);
    };

    // PREVENT HYDRATION ERROR
    if (!mounted) {
        return <div className="min-h-screen bg-gray-50" />;
    }

    return (

        <div className="min-h-screen bg-gray-50">

            <div className="max-w-7xl mx-auto px-5 md:px-10 py-10">

                {/* PAGE HEADING */}
                <div className="mb-8">

                    <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700 mb-2">
                        Explore QuickKart
                    </p>

                    <h1 className="text-3xl font-bold text-gray-900">
                        All Categories
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Explore all categories and find your everyday essentials.
                    </p>

                </div>

                {/* LOADING */}
                {loading ? (

                    <div className="text-center py-16 text-gray-500">
                        Loading categories...
                    </div>

                ) : !store?._id ? (

                    <div className="text-center py-16 text-gray-500">
                        Please select a store to view categories.
                    </div>

                ) : categories.length > 0 ? (

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

                        {categories.map((category) => (

                            <div
                                key={category._id}
                                onClick={() => handleCategoryClick(category)}
                                className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-lg hover:-translate-y-1 transition"
                            >

                                {/* CATEGORY IMAGE */}
                                <div className="h-40 sm:h-48 bg-emerald-50 flex items-center justify-center p-4">

                                    {category.image ? (

                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                                        />

                                    ) : (

                                        <span className="text-6xl">
                                            🛒
                                        </span>

                                    )}

                                </div>

                                {/* CATEGORY NAME */}
                                <div className="p-4 text-center">

                                    <h2 className="font-semibold text-gray-800 group-hover:text-emerald-700 transition">
                                        {category.name}
                                    </h2>

                                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                                        {category.description}
                                    </p>

                                    <p className="text-xs font-semibold text-emerald-700 mt-3">
                                        Explore →
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <div className="text-center py-16">

                        <div className="text-5xl mb-4">
                            📦
                        </div>

                        <h2 className="text-lg font-semibold text-gray-800">
                            No Categories Found
                        </h2>

                        <p className="text-sm text-gray-500 mt-2">
                            Categories will appear here when available.
                        </p>

                    </div>

                )}

            </div>

        </div>

    );

}
