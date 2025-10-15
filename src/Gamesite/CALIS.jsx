import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Hd2 from "../component/pic/Hd2.jpg";
import Ph from "../component/pic/Ph.jpg";
import Ds from "../component/pic/Ds.jpg";
import Sf from "../component/pic/Sf.jpg";
import CALISTOPRO from '../component/Poster/CALISTOPRO.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const CALIS = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,100'); // เก็บราคา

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
      <img src={CALISTOPRO} className="w-[420px] h-auto object-cover rounded-lg" />
      
      {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
      <div className="ml-5">
        {/* ชื่อเกม */}
        <h1 className="text-4xl font-bold">The Callisto Protocol
        </h1>
        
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
                    <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,100')}>Standard Edition - ฿ 1,100</a>
                  </li>
                  <li>
                    <a onClick={() => handleEditionChange('Digital Deluxe Edition', '฿ 1,449')}> Digital Deluxe Edition - ฿ 1,449</a>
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
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Storytelling">เน้นการเล่าเรื่อง</Link></div>
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Fps">ยิงมุมมองบุคคลที่สาม</Link></div>
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Horror">สยองขวัญ</Link></div>
           </div>
          <a className='text-2xl mt-6'>
          

          
          เอาชีวิตรอดเพื่อหลบหนีความน่าสะพรึงกลัวของ Callisto และเปิดเผยความลับอันดำมืดของพระจันทร์ที่ตายแล้วของดาวพฤหัสบดี</a>
       
        </div>
      </div>
    </div>

    {/* แสดง Slider ให้อยู่ตรงกลาง */}
    <div className="flex justify-center mb-10 shadow-2xl">
      <Slider {...settings} className="w-[1280px] h-[720px]">
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1544020/ss_4daaba46ca4be453dfdc2c1c2af5f96c85921457.1920x1080.jpg?t=1711549418" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1544020/ss_187717234058d8d23583cbde9dcd0b22456fcd2d.1920x1080.jpg?t=1711549418" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1544020/ss_3eaa6817de5d3849c0f6fa04b937165147804c82.1920x1080.jpg?t=1711549418" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1544020/ss_bcee7d0948cdcd3ff45012f10ebc6fc73a8ffc61.1920x1080.jpg?t=1711549418" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1544020/ss_de29d0ab464ad309dfcdfffc4635838847af6f68.1920x1080.jpg?t=1711549418" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1544020/ss_5437b99db6289ef8ec9360be734c7a716879efd3.1920x1080.jpg?t=1711549418" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
    
    
      </Slider>
    </div>
    <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
    <div className="flex justify-center items-center mt-10 mb-10">
      <div className="flex space-x-4 w-[1280px]">
      <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Hd2} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Helldriver 2</h2>
              <p>ประชาธิปไตยต้องมาก่อน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,290 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Hell2"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ds} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">dead space</h2>
              <p>รวมเราเป็นหนึ่งไอซิค</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Horror">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,599 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Dead"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ph} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Phasmophobia</h2>
              <p>หมอปลา Game</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Co_op">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 229</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/PHAS"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

           <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Sf} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Sons Of The Forest</h2>
              <p>ป่าสยองของคนฮอตตก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>

                <div className="badge badge-outline">
                  <Link to="/Horror">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 590</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/SOF"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default CALIS