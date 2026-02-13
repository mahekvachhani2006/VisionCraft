import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "../Styling/ElevateLook.css";

import AviatorImg from "../Images/ElevateLook/Aviator.png";
import CatEyeImg from "../Images/ElevateLook/Cat-Eye.png";
import ClubmasterImg from "../Images/ElevateLook/Clubmaster.png";
import GeometricImg from "../Images/ElevateLook/Geometric.png";
import NavigatorImg from "../Images/ElevateLook/Navigator.png";
import OvalImg from "../Images/ElevateLook/Oval.png";
import RectangleImg from "../Images/ElevateLook/Rectangle.png";
import RoundImg from "../Images/ElevateLook/Round.png";
import SquareImg from "../Images/ElevateLook/Square.png";
import WayfarerImg from "../Images/ElevateLook/Wayfarer.png";

const ElevateLook = () => {
  const frameCollections = [
    { id: 1, name: "Aviator", image: AviatorImg },
    { id: 2, name: "Cat-Eye", image: CatEyeImg },
    { id: 3, name: "Clubmaster", image: ClubmasterImg },
    { id: 4, name: "Geometric", image: GeometricImg },
    { id: 5, name: "Navigator", image: NavigatorImg },
    { id: 6, name: "Oval", image: OvalImg },
    { id: 7, name: "Rectangle", image: RectangleImg },
    { id: 8, name: "Round", image: RoundImg },
    { id: 9, name: "Square", image: SquareImg },
    { id: 10, name: "Wayfarer", image: WayfarerImg },
  ];

  return (
    <div className="elevate-section">
      <div className="elevate-header">
        <h1>ELEVATE YOUR LOOK</h1>
        <p>Our hottest collections</p>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={true}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        speed={1000}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mySwiper"
      >
        {frameCollections.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="frame-card">
              <div className="img-container">
                <img src={item.image} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <button className="explore-btn">Explore</button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ElevateLook;