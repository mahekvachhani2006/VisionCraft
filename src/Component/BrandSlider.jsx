import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// અગત્યનું: Autoplay ને modules માંથી ઈમ્પોર્ટ કરો
import { Navigation, Autoplay } from 'swiper/modules'; 

// CSS Imports
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay'; 
import '../Styling/BrandSlider.css';

// લોગો ઈમ્પોર્ટ્સ (તમારા ૨૫ લોગો)
import Logo1 from '../Images/Icons/1.png';
import Logo2 from '../Images/Icons/2.png';
import Logo3 from '../Images/Icons/3.png';
import Logo4 from '../Images/Icons/4.jpg';
import Logo5 from '../Images/Icons/5.png';
import Logo6 from '../Images/Icons/6.png';
import Logo7 from '../Images/Icons/7.png';
import Logo8 from '../Images/Icons/8.png';
import Logo9 from '../Images/Icons/9.png';
import Logo10 from '../Images/Icons/10.png';
import Logo11 from '../Images/Icons/11.png';
import Logo12 from '../Images/Icons/12.svg';
import Logo13 from '../Images/Icons/13.svg';
import Logo14 from '../Images/Icons/14.svg';
import Logo15 from '../Images/Icons/15.svg';
import Logo16 from '../Images/Icons/16.svg';
import Logo17 from '../Images/Icons/17.svg';
import Logo18 from '../Images/Icons/18.svg';
import Logo19 from '../Images/Icons/19.png';
import Logo20 from '../Images/Icons/20.svg';
import Logo21 from '../Images/Icons/21.svg';
import Logo22 from '../Images/Icons/22.png';
import Logo23 from '../Images/Icons/23.png';
import Logo24 from '../Images/Icons/24.png';
import Logo25 from '../Images/Icons/25.png';

const BrandSlider = () => {
  const brandLogos = [
    Logo1, Logo2, Logo3, Logo4, Logo5, Logo6, Logo7, Logo8, Logo9, Logo10,
    Logo11, Logo12, Logo13, Logo14, Logo15, Logo16, Logo17, Logo18, Logo19, Logo20,
    Logo21, Logo22, Logo23, Logo24, Logo25
  ];

  return (
    <div className="brand-slider-section">
      <div className="slider-container">
        <Swiper
          // મોડ્યુલ્સ લિસ્ટમાં Autoplay હોવું ફરજિયાત છે
          modules={[Navigation, Autoplay]} 
          spaceBetween={25}
          slidesPerView={5}
          navigation={true}
          loop={true}
          speed={1000} // સ્લાઈડ થવાની સ્પીડ (૧ સેકન્ડ)
          autoplay={{
            delay: 3000, // ૩ સેકન્ડનો વિલંબ
            disableOnInteraction: false, // ક્લિક કર્યા પછી પણ ચાલુ રહેશે
          }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 25 },
          }}
          className="logo-swiper"
        >
          {brandLogos.map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="logo-card">
                <img src={logo} alt={`Brand Logo ${index + 1}`} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default BrandSlider;