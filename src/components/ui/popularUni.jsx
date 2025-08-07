'use client';

import React, { useState, useEffect } from "react";
import axios from "axios";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { getUniversityLogoPath, getUniversityInitials } from "@/lib/utils";

const UniversitySlider = () => {
  const router = useRouter();

  const handleListingClick = (universityId) => {
    router.push(`/listing/${universityId}`);
  };

  const [universities, setUniversities] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(window.innerWidth < 760 ? 2 : 3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    axios
      .get("/api/universities")
      .then((response) => {
        setUniversities(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching universities:", error);
        setUniversities([]);
      });
  }, []);

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? universities.length - cardsPerView : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === universities.length - cardsPerView ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Popular Universities</h2>
        <div className="flex gap-4">
          <button
            onClick={handlePrevious}
            aria-label="Previous slide"
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <BsChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <BsChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          className={`flex transition-transform duration-500 ease-in-out ${
            cardsPerView === 2 ? "gap-2" : "gap-4"
          }`}
          style={{
            transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
          }}
        >
          {universities.map((university) => (
            <div
              key={university._id}
              className={`bg-white rounded-xl shadow-lg hover:shadow-xl cursor-pointer transition-shadow duration-300 ${
                cardsPerView === 2 ? "min-w-[calc(50%-0.5rem)] p-6" : "min-w-[calc(33.5%-1rem)] p-6"
              }`}
              role="group"
              aria-label={`University card for ${university.name}`}
              onClick={() => handleListingClick(university._id)}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 bg-white rounded-lg shadow-md flex items-center justify-center border-2 border-gray-100">
                  <img
                    src={getUniversityLogoPath(university.name)}
                    alt={`${university.name} logo`}
                    className="w-16 h-16 object-contain"
                    onError={(e) => {
                      console.log('Logo failed to load:', e.target.src);
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="hidden w-16 h-16 bg-[#65702f] rounded flex items-center justify-center text-white font-bold text-lg">
                    {getUniversityInitials(university.name)}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">
                  {university.name}
                </h3>
                <p className="text-gray-600 text-sm text-center">
                  {university.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UniversitySlider;
