'use client';

import React, { useState, useEffect } from "react";
import { FaSort, FaStar, FaUsers, FaArrowUp, FaArrowLeft, FaArrowRight, FaBookmark, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getUniversityLogoPath, getUniversityInitials } from "@/lib/utils";

const ListingPage = () => {
  const [hostels, setHostels] = useState([]);
  const [university, setUniversity] = useState(null);
  const params = useParams();
  const universityId = params.id;
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("Default");
  const [showSortOptions, setShowSortOptions] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [bookmarkedHostels, setBookmarkedHostels] = useState([]);

  const hostelsPerPage = 12;

  const fetchHostels = async (universityId) => {
    try {
      console.log('Fetching hostels for university ID:', universityId);
      const response = await fetch(`/api/hostels/by-university/${universityId}`);
      const data = await response.json();
      console.log('Hostels data received:', data);
      setHostels(data || []);
    } catch (error) {
      console.error("Error fetching hostels:", error);
      setHostels([]);
    }
  };

  const fetchUniversity = async (universityId) => {
    try {
      console.log('Fetching university for ID:', universityId);
      const response = await fetch(`/api/universities/${universityId}`);
      const data = await response.json();
      console.log('University data received:', data);
      setUniversity(data);
    } catch (error) {
      console.error("Error fetching university:", error);
      setUniversity(null);
    }
  };

  useEffect(() => {
    if (universityId) {
      fetchHostels(universityId);
      fetchUniversity(universityId);
    }
  }, [universityId]);

  const toggleBookmark = (hostelId) => {
    setBookmarkedHostels((prev) =>
      prev.includes(hostelId) ? prev.filter((id) => id !== hostelId) : [...prev, hostelId]
    );
  };

  const sortHostels = (hostels) => {
    switch (sortOption) {
      case "Price (Low to High)":
        return [...hostels].sort((a, b) => a.price - b.price);
      case "Price (High to Low)":
        return [...hostels].sort((a, b) => b.price - a.price);
      case "Rating":
        return [...hostels].sort((a, b) => b.rating - a.rating);
      case "Guests per Room":
        return [...hostels].sort((a, b) => b.guestsPerRoom - a.guestsPerRoom);
      default:
        return hostels;
    }
  };

  const sortedHostels = sortHostels(hostels);
  const totalPages = Math.ceil(sortedHostels.length / hostelsPerPage);
  const currentHostels = sortedHostels.slice(
    (currentPage - 1) * hostelsPerPage,
    currentPage * hostelsPerPage
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    scrollToTop();
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24 bg-[#fdf9e4] min-h-screen">
      <div className="mb-8">
        {university && (
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 mr-4 bg-white rounded-lg shadow-md flex items-center justify-center">
              <img
                src={getUniversityLogoPath(university.name)}
                alt={`${university.name} logo`}
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  console.log('Logo failed to load:', e.target.src);
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="hidden w-12 h-12 bg-[#65702f] rounded flex items-center justify-center text-white font-bold text-lg">
                {getUniversityInitials(university.name)}
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Hostels near {university.name}
              </h1>
              <p className="text-gray-600 text-lg">{university.location}</p>
              <p className="text-gray-500 text-sm">{university.address}</p>
            </div>
          </div>
        )}
        {!university && (
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Find Your Perfect Hostel
          </h1>
        )}
      </div>

      <div className="relative mb-6">
        <button
          onClick={() => setShowSortOptions(!showSortOptions)}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-gray-800"
        >
          <FaSort />
          <span>Sort by: {sortOption}</span>
        </button>

        {showSortOptions && (
          <div className="absolute mt-2 w-48 bg-white rounded-lg shadow-xl z-10">
            {["Default", "Price (Low to High)", "Price (High to Low)", "Rating", "Guests per Room"].map((option) => (
              <button
                key={option}
                onClick={() => {
                  setSortOption(option);
                  setShowSortOptions(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors duration-200 text-gray-800"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>

      {currentHostels.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {currentHostels.map((hostel) => (
            <Link key={hostel._id} href={`/item-uni/${hostel._id}`} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="relative h-48">
                <img
                  src={hostel.image ? `/images/hostels/${hostel.image}` : "https://images.unsplash.com/photo-1555854877-bab0e564b8d5"}
                  alt={hostel.name}
                  className="absolute h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5";
                  }}
                />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleBookmark(hostel._id);
                  }}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <FaBookmark
                    className={`${bookmarkedHostels.includes(hostel._id) ? "text-blue-500" : "text-gray-400"} text-xl`}
                  />
                </button>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <h2 className="text-lg font-semibold text-gray-800">{hostel.name}</h2>
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <span className="text-gray-600 text-sm truncate">{hostel.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaPhone className="text-gray-400" />
                  <span className="text-gray-600 text-sm">{hostel.contactNo}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-[#65702f] text-white text-xs px-2 py-1 rounded capitalize">
                    {hostel.type} Hostel
                  </span>
                </div>
                {hostel.price && (
                  <div className="text-xl font-bold text-gray-900">{hostel.price}</div>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Hostels Found</h3>
            <p className="text-gray-600 mb-4">
              {university ? `No hostels are currently listed for ${university.name}.` : 'No hostels are currently available.'}
            </p>
            <p className="text-gray-500 text-sm">
              Check back soon or contact us to add your hostel!
            </p>
          </div>
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex justify-center">
          <div className="flex gap-2 items-center">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${currentPage === 1 ? "bg-gray-200 cursor-not-allowed text-gray-500" : "bg-[#65702f] hover:bg-[#59622b] text-white"}`}
            >
              <FaArrowLeft />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg transition-colors duration-200 ${currentPage === page ? "bg-[#65702f] text-white" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${currentPage === totalPages ? "bg-gray-200 cursor-not-allowed text-gray-500" : "bg-[#65702f] hover:bg-[#59622b] text-white"}`}
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      )}

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 bg-[#65702f] hover:bg-[#59622b] text-white p-4 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default ListingPage;
