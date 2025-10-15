import React from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import St6banner from '../component/pic/St6banner.jpg'
import Cp2077banner from '../component/pic/Cp2077banner.jpg'
import Hd2banner from '../component/pic/Hd2banner.jpg'
import Bf1banner from '../component/pic/Bf1banner.jpg'


const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:3000
  };

  return (
    
    <div className="w-full flex justify-center pt-10">
      <Slider {...settings} className="w-[1280px] h-[480px]">
        <div className="w-full h-full relative">
        <Link to={'/ST6'}>
          <img
            src={St6banner}
            className="w-[1280px] h-[480px] object-cover" /></Link>
        </div>
        <div className="w-full h-full relative">
        <Link to={'/CP2077'}>
          <img
            src={Cp2077banner}
            className="w-[1280px] h-[480px] object-cover" /></Link>
        </div>
        <div className="w-full h-full relative">
        <Link to={'/Hell2'}>
          <img
            src={Hd2banner}
            className="w-[1280px] h-[480px] object-cover" /></Link>
        </div>
        <div className="w-full h-full relative">
        <Link to={'/BFI'}>
          <img
            src={Bf1banner}
            className="w-[1280px] h-[480px] object-cover" /></Link>
        </div>
      </Slider>
    </div>
  );
};

export default Banner;
