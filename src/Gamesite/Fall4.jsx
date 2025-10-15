import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import Bd3 from "../component/pic/Bd3.jpg";
import Wt3 from "../component/pic/Wt3.jpg";
import Kd from "../component/pic/Kd.jpg";
import Cp from "../component/pic/Cp.jpg";
import Fallout4 from '../component/Poster/Fallout4.jpg'; // ปรับเป็น path ของรูปภาพจริง
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const Fall4 = () => {
   // สร้าง state สำหรับเก็บ Edition ที่เลือกและราคา
   const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
   const [price, setPrice] = useState('฿ 660'); // เก็บราคา
 
   // ฟังก์ชันจัดการการเปลี่ยนแปลงของ Dropdown
   const handleEditionChange = (edition, editionPrice) => {
     setSelectedEdition(edition);
     setPrice(editionPrice);
   };
 
  return (
    <div className="w-full flex flex-col items-center pt-10 text-white">
      
    {/* Container ที่เป็น flex เพื่อจัดวางรูปภาพและเนื้อหาในแนวนอน */}
    <div className="flex w-full max-w-[1280px] mx-auto mb-10">
      
      {/* รูปภาพเกม Street Fighter 6 */}
      <img src={Fallout4} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
      
      {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
      <div className="ml-5">
        {/* ชื่อเกม */}
        <h1 className="text-4xl font-bold">Fallout 4</h1>
        
        {/* Dropdown เมนูที่อยู่ข้างล่างของชื่อเกม */}
        <div className="flex flex-col mt-4">
          <div className="navbar bg-base-300 rounded-box">
            
            {/* จัดวาง Dropdown เมนูและปุ่มเพิ่มเติม */}
            <div className="flex items-center   w-[824px]">
              
              {/* Dropdown เมนู */}
              <div className="dropdown w-[400px]">
                <div tabIndex={0} role="button" className="btn btn-ghost rounded-btn text-2xl pl-1">Select Edition</div>
                
                {/* รายการใน Dropdown */}
                <ul
                  tabIndex={0}
                  className="menu dropdown-content bg-base-100 rounded-box z-[1] shadow text-xl">
                  <li>
                    <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,929')}>Standard Edition - ฿ 660</a>
                  </li>
                  <li>
                    <a onClick={() => handleEditionChange('Game of the Year Edition', '฿ 2,739')}>Game of the Year Edition - ฿ 1,310</a>
                  </li>
                </ul>
              </div>
              
              {/* แสดงราคา */}
              {selectedEdition && (
                <div className="w-[400px]">
                  <p className="text-2xl text-end">{selectedEdition} {price}</p>
                </div>
              )}
            </div>
          </div>
          
          {/* ปุ่มสั่งซื้อ */}
          <a className="btn btn-ghost rounded-btn text-2xl mt-5 bg-green-700">สั่งซื้อเลย</a>
          <div className="card-actions justify-center mt-7">
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Rpg">สวมบทบาท</Link></div>
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
           </div>
          <a className='text-2xl mt-6'>
          Bethesda Game Studios ผู้สร้าง Fallout 3 และ The Elder Scrolls V: Skyrim ที่ได้รับรางวัล ยินดีต้อนรับคุณสู่โลกแห่ง Fallout 4 เกมที่ทะเยอทะยานที่สุดเท่าที่เคยมีมา และเกมโอเพนเวิลด์เจเนอเรชันถัดไป</a>
       
        </div>
      </div>
    </div>

    {/* แสดง Slider ให้อยู่ตรงกลาง */}
    <div className="flex justify-center mb-10 shadow-2xl">
      <Slider {...settings} className="w-[1280px] h-[720px]">
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/ss_f7861bd71e6c0c218d8ff69fb1c626aec0d187cf.1920x1080.jpg?t=1722458054" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/ss_910437ac708aed7c028f6e43a6224c633d086b0a.1920x1080.jpg?t=1722458054" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/ss_f649b8e57749f380cca225db5074edbb1e06d7f5.1920x1080.jpg?t=1722458054" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/ss_5e2d136759e0ff4e0d74940fffc9c64e8cdcd833.1920x1080.jpg?t=1722458054" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/ss_6834be966451a9b0f12eb4f68bfb0853ea0b7267.1920x1080.jpg?t=1722458054" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/ss_9fe61e344e1bb082095df9cd9945d59a5f3551a0.1920x1080.jpg?t=1722458054" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
      </Slider>
    </div>
    <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
    <div className="flex justify-center items-center mt-10 mb-10">
      <div className="flex space-x-4 w-[1280px]">
      <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Kd} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Kingdom Come: Deliverance</h2>
              <p>Henry ผจญภัย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 711 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/KDD"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Cp} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">cyberpunk 2077</h2>
              <p>อรุณสวัสดิ์ Nightcity</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,799 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/CP2077"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Bd3} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Baldur's gate 3</h2>
              <p>4 คนผจญภัย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,799 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BD3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Wt3} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">The witcher 3</h2>
              <p>ตามหาลูกเควสรองเล่นไพ่เควสหลัก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,099 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/With3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
      </div>
    </div>
    
    <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
    </div>   
    </div>
            
);
};

export default Fall4