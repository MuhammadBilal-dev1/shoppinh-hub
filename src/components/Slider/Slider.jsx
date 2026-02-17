import React from "react";
import "./Slider.scss";
// Swiper Components aur Styles import karein
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Aapki images ka import
import * as Images from "../../utils/images";

function Slider() {
  const sliderImages = [
    Images.slider_img_1, 
    Images.slider_img_2, 
    Images.slider_img_3
  ].filter(img => img !== undefined);

  return (
    <div className="hero-slider">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {sliderImages.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="hero-slider-item">
              <img src={img} alt={`slider-${index}`} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Slider;