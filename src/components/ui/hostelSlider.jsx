'use client';

import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HostelCard from "./hostelCard";
import { useRouter } from "next/navigation";
import axios from "axios";

const HostelSlider = () => {
  const router = useRouter();
  const [hostelsData, setHostelsData] = useState([]);

  const handleHostelClick = (hostel) => {
    router.push(`/item/${hostel._id}`);
  };

  useEffect(() => {
    // Fetch all hostels and select 3 random ones for featured section
    const fetchRandomHostels = async () => {
      try {
        const response = await axios.get('/api/hostel');
        const allHostels = response.data || [];
        
        // Select 3 random hostels
        const shuffled = allHostels.sort(() => 0.5 - Math.random());
        const selectedHostels = shuffled.slice(0, 3);
        
        setHostelsData(selectedHostels);
      } catch (error) {
        console.error('Error fetching hostels:', error);
        setHostelsData([]);
      }
    };

    fetchRandomHostels();
  }, []);

  return (
    <div className="px-4 md:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 pb-8">Featured Hostels</h2>
      {hostelsData.length > 0 ? (
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
            bulletClass: "swiper-pagination-bullet !bg-blue-500",
            bulletActiveClass: "swiper-pagination-bullet-active !bg-[#5d662e]",
          }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            420: { slidesPerView: 1, centeredSlides: true },
            768: { slidesPerView: 2, centeredSlides: false },
            1024: { slidesPerView: 3, centeredSlides: false },
            1440: { slidesPerView: 3, centeredSlides: false },
          }}
          className="relative"
        >
          {hostelsData.map((hostel, index) => (
            <SwiperSlide key={index}>
              <div onClick={() => handleHostelClick(hostel)} className="cursor-pointer">
                <HostelCard hostel={hostel} />
              </div>
            </SwiperSlide>
          ))}
          <div className="swiper-button-prev !w-10 !h-10 !bg-white !rounded-full !shadow-md !text-blue-500 after:!text-lg after:!font-bold"></div>
          <div className="swiper-button-next !w-10 !h-10 !bg-white !rounded-full !shadow-md !text-blue-500 after:!text-lg after:!font-bold"></div>
        </Swiper>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No hostels available yet. Check back soon!</p>
        </div>
      )}
      <div className="swiper-pagination !static mt-8"></div>
    </div>
  );
};

export default HostelSlider;
