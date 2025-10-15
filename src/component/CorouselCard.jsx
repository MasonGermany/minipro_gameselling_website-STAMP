import React, { useState, useRef } from "react";
import { Link } from 'react-router-dom';
import St6 from '../component/pic/St6.jpg'
import Rdr from '../component/pic/Rdr.jpg'
import Fc24 from '../component/pic/Fc24.jpg'
import Me from '../component/pic/Me.jpg'
import Pz from '../component/pic/Pz.jpg'
import Gt from '../component/pic/Gt.jpg'
import ST6 from "../Gamesite/ST6";
// คอมโพเนนต์การ์ดที่ปรับปรุงแล้ว
//สร้างตัวแปร Card ขึ้นมาเพื่อเก็บข้อมูล
const Card = ({ image, title, content, price, link }) => (
  <div className="card bg-base-100 w-[400px] h-[435px] shadow-xl mx-2 cursor-pointer mb-5">
    <figure>
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover rounded-t-lg"
      />
    </figure>
    <div className="card-body text-white">
      <h2 className="card-title">{title}</h2>
      <p>{content}</p>
      <div className="card-actions absolute bottom-0 left-0 m-6">
        <span className="text-3xl font-bold text-white">{price}</span>
      </div>
      <div className="card-actions justify-end">
        <Link to={link} className="btn btn-primary ml-4">
          Buy Now
        </Link>
      </div>
    </div>
  </div>
);



const CarouselCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideRef = useRef(null);

  // ข้อมูลตัวอย่างสำหรับการ์ด
  const slides = [
    {
      image: St6,
      title: 'Street fighter 6',
      content: 'เตะๆต่อย สอยหน้าและตะโกนว่าฮาโดวเคน',
      price: '1,929฿',
      link: '/ST6', // ใช้ link ที่ถูกต้อง
    },
    {
      image: Rdr,
      title: 'Red dead redemtion 2',
      content: 'คุณเป็นคนดีนะ อาเธอร์ มอร์แกน',
      price: '฿1,599',
      link: '/RDR2', // เพิ่ม link ที่ถูกต้อง
    },
    {
      image: Fc24,
      title: 'EA SPORTS FC™ 24',
      content: 'เอ็มปัปเป้บวกแปด',
      price: '฿ 549 ',
      link: '/FM2024', // เพิ่ม link ที่ถูกต้อง
    },
    {
      image: Pz,
      title: 'Project zomboid',
      content: 'ซอมบี้เต็มไปหมดดด',
      price: '฿ 400 ',
      link: '/PJZ', // เพิ่ม link ที่ถูกต้อง
    },
    {
      image: Me,
      title: 'Metro Exodus',
      content: 'รถไฟไปโคราช',
      price: '฿ 712',
      link: '/Metro', // เพิ่ม link ที่ถูกต้อง
    },
    {
      image: Gt,
      title: 'Ghost of Tsushima',
      content: 'เกียรติยศและศักดิ์ศรี',
      price: '฿ 1,699 ',
      link: '/Ghost', // เพิ่ม link ที่ถูกต้อง
    },
  ];

  const slideWidth = 310; // ความกว้างของแต่ละการ์ด
  const slideMargin = 16; // ขอบ (8px บนแต่ละด้าน)
  const containerWidth = 1300; // ความกว้างของคอนเทนเนอร์คารูเซล
  const wrapAroundThreshold = 1200; // ขีดจำกัดเพื่อให้สามารถวนกลับ

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = (prevIndex + 1) % slides.length;
      const maxOffset = wrapAroundThreshold;
      return newIndex * (slideWidth + slideMargin) > maxOffset ? 0 : newIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = (prevIndex - 1 + slides.length) % slides.length;
      return newIndex < 0 ? 0 : newIndex;
    });
  };

  // คำนวณค่า transform
  const translateX = -Math.min(
    currentIndex * (slideWidth + slideMargin),
    wrapAroundThreshold
  );

  return (
    <div className="mx-auto max-w-[1280px] h-[500px] mt-8 mb-40">
      <div className="divider mt-10 text-3xl">Recommend for you</div>

      <div className="relative overflow-hidden rounded-lg">
        <div className="flex flex-row items-center mb-5">
          <div>
            <img
              src="https://png.pngtree.com/png-vector/20221007/ourmid/pngtree-recommended-label-png-image_6289879.png"
              alt="Description"
              style={{ width: '100px', height: '100px' }}
            />
          </div>
          <div className="mx-2 text-4xl">แนะนำสำหรับคุณเพราะคุณนั้นเจ๋ง</div>
        </div>
        <div
          className="flex items-stretch w-[200%] transform transition-transform duration-500 flex-row"
          style={{ transform: `translateX(${translateX}px)` }}
          ref={slideRef}
        >
          {slides.map((slide, index) => (
            <Card
              key={index}
              image={slide.image}
              title={slide.title}
              content={slide.content}
              price={slide.price}
              link={slide.link} // ส่ง link ให้กับ Card
            />
          ))}
        </div>
        <button
          aria-label="Next Slide"
          className="absolute top-1/2 left-4 transform -translate-y-1/2 w-10 h-10 bg-gray-800 text-white flex items-center justify-center rounded-full text-xl"
          onClick={nextSlide}
        >
          <span className="relative top-[-2.5px]">‹</span>
        </button>
        <button
          aria-label="Previous Slide"
          className="absolute top-1/2 right-4 transform -translate-y-1/2 w-10 h-10 bg-gray-800 text-white flex items-center justify-center rounded-full text-xl"
          onClick={prevSlide}
        >
          <span className="relative top-[-2.5px]">›</span>
        </button>
      </div>
    </div>
  );
};

export default CarouselCard;