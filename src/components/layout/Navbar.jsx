'use client';

import { useEffect, useState } from "react";
import { FiMenu, FiX, FiUser, FiChevronDown, FiLogOut } from "react-icons/fi";
import { useRouter } from "next/navigation";

import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useUser } from "@/contexts/UserAuth";

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const { user, logout } = useUser();
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false); // Default state

    useEffect(() => {
        setIsLoggedIn(user?.isAuthenticated || false); // Sync state with context
    }, [user]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isUserDropdownOpen && !event.target.closest('.user-dropdown')) {
                setIsUserDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isUserDropdownOpen]);

    const handleLogoutClick = () => {
        signOut(auth)
            .then(() => {
                logout(); // Clear user state
                setIsLoggedIn(false); // Update UI state
                setIsUserDropdownOpen(false); // Close dropdown
            })
            .catch(() => {
                console.error("Logout failed");
            });
    };

    const handleSignUpClick = () => router.push("/signup");
    const handleLoginClick = () => router.push("/login");
    const backToHome = () => router.push("/");

    return (
        <nav className="bg-[#fdf9e4] backdrop-blur-sm fixed w-full top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div
                        className="flex-shrink-0 bg-[#65702f] p-2 rounded-[8px] cursor-pointer"
                        onClick={backToHome}
                    >
                        <img className="h-8 w-auto" src="/Door-1.svg" alt="Company Logo" />
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        <a
                            onClick={() => router.push("/about")}
                            className="text-gray-900 hover:text-[#59622b] px-3 py-2 rounded-md text-sm font-bold cursor-pointer"
                        >
                            About
                        </a>
                        <a
                            onClick={() => router.push("/contact")}
                            className="text-gray-900 hover:text-[#59622b] px-3 py-2 rounded-md text-sm font-bold cursor-pointer"
                        >
                            Contact Us
                        </a>
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {isLoggedIn ? (
                            <div className="relative user-dropdown">
                                <button
                                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                                    className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-[#65702f] hover:bg-[#59622b] rounded-full transition-colors duration-200"
                                >
                                    <FiUser size={16} />
                                    <span>{user?.fullName || 'User'}</span>
                                    <FiChevronDown size={14} className={`transition-transform duration-200 ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {isUserDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                                        <div className="px-4 py-2 border-b border-gray-100">
                                            <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
                                            <p className="text-xs text-gray-500">{user?.email}</p>
                                        </div>
                                        <button
                                            onClick={handleLogoutClick}
                                            className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                                        >
                                            <FiLogOut size={14} />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <button
                                    onClick={handleLoginClick}
                                    className="px-4 py-2 text-sm font-medium text-gray-900 hover:text-[#59622b] rounded-md"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={handleSignUpClick}
                                    className="px-4 py-2 text-sm font-medium text-white bg-[#65702f] hover:bg-[#59622b] rounded-md"
                                >
                                    Sign Up
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
