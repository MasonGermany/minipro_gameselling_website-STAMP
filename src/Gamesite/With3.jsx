import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Kd from "../component/pic/Kd.jpg";
import Cp from "../component/pic/Cp.jpg";
import Fo4 from "../component/pic/Fo4.jpg";
import Er from "../component/pic/Er.jpg";

import Witcher3 from '../component/Poster/Witcher3.jpg'; 

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};
const With3 = () => {
  // สร้าง state สำหรับเก็บ Edition ที่เลือกและราคา
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,039'); // เก็บราคา

  // ฟังก์ชันจัดการการเปลี่ยนแปลงของ Dropdown
  const handleEditionChange = (edition, editionPrice) => {
    setSelectedEdition(edition);
    setPrice(editionPrice);
  };

  return (
    // Container หลักที่ทำให้เนื้อหากลางหน้าจอและมีการเพิ่มระยะห่างจากขอบบน
    <div className="w-full flex flex-col items-center pt-10 text-white">
      
      {/* Container ที่เป็น flex เพื่อจัดวางรูปภาพและเนื้อหาในแนวนอน */}
      <div className="flex w-full max-w-[1280px] mx-auto mb-10">
        
        {/* รูปภาพเกม Street Fighter 6 */}
        <img src={Witcher3} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
        
        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold">The Witcher 3: Wild Hunt</h1>
          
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
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,039')}>Standard Edition - ฿ 1,039</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Complete Edition', '฿ 1,299')}>Complete Edition - ฿ 1,299</a>
                    </li>
                    {/* <li>
                      <a onClick={() => handleEditionChange('Ultimate Edition', '฿ 3,389')}>Ultimate Edition - ฿ 3,389</a>
                    </li> */}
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
            <a className='text-2xl mt-6'>คุณคือเกรัลท์แห่งริเวีย นักล่าสัตว์ประหลาดรับจ้าง ที่ที่คุณยืนอยู่คือทวีปที่แตกแยกด้วยสงครามและเต็มไปด้วยมอนสเตอร์ที่คุณสามารถสำรวจได้ตามใจคุณ ผู้ติดต่อคนปัจจุบันของคุณน่ะหรือ ตามหาสิรี เด็กในคำทำนาย อาวุธที่มีชีวิตที่เปลี่ยนรูปร่างของโลกได้</a>
         
          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_5710298af2318afd9aa72449ef29ac4a2ef64d8e.1920x1080.jpg?t=1721646225" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_112b1e176c1bd271d8a565eacb6feaf90f240bb2.1920x1080.jpg?t=1721646225" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_107600c1337accc09104f7a8aa7f275f23cad096.1920x1080.jpg?t=1721646225" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_8ac1dc847388e59b1be1c5ea5ca592d5861756cc.1920x1080.jpg?t=1721646225" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_d5b80eb63c12a6484f26796f3e34410651bba068.1920x1080.jpg?t=1721646225" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_908485cbb1401b1ebf42e3d21a860ddc53517b08.1920x1080.jpg?t=1721646225" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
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
              <img src={Er} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">ELDEN RING</h2>
              <p>จงลุกขึ้นผู้มัวหมองเอ๋ยย</p>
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
              <Link to="/EDR"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Fo4} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Fallout 4</h2>
              <p>หลับไป 200 ปี ตื่นมาอีกทีโลกไม่เหมือนเดิม</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 660 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Fall4"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
      </div>   
      </div>
              
  )
}

export default With3