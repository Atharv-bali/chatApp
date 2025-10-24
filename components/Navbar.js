"use client";

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import React from "react";

export default function Navbar() {
    // const user = useUser()
    // console.log(user.user?.id)
    return (
        <>
            {/* Fixed Navbar */}
            <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Brand */}
                        <div className="flex-shrink-0 flex items-center">
                            <Link
                                href="/"
                                className="text-2xl font-bold text-indigo-600 dark:text-indigo-400"
                            >
                                PieChart
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-6">
                            <Link
                                href="/"
                                className="hover:text-indigo-500 text-gray-700 dark:text-gray-200 transition"
                            >
                                Home
                            </Link>
                            <Link
                                href="/forums"
                                className="hover:text-indigo-500 text-gray-700 dark:text-gray-200 transition"
                            >
                                Forums
                            </Link>
                            <Link
                                href="/chat"
                                className="hover:text-indigo-500 text-gray-700 dark:text-gray-200 transition"
                            >
                                UserChat
                            </Link>
                            <UserButton />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Spacer so content is not hidden under navbar */}
            <div className="h-16 md:h-16"></div>
        </>
    );
}
