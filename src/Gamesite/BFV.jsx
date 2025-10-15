import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Me from "../component/pic/Me.jpg";
import Wf2 from "../component/pic/Wf2.jpg";
import Bf1 from "../component/pic/Bf1.jpg";
import Bf2042 from "../component/pic/Bf2042.jpg";
import BATTLEFIELD5 from '../component/Poster/BATTLEFIELD5.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const BFV = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,399'); // เก็บราคา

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
        <img src={BATTLEFIELD5} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
        
        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold">Battlefield™ V</h1>
          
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
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,399')}>Standard Edition - ฿ 1,399</a>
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
                  <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link></div>
               
             </div>
            <a className='text-2xl mt-6'>นี่คือประสบการณ์การเล่น Battlefield™ V ที่สมบูรณ์ที่สุด เข้าร่วมความขัดแย้งที่ยิ่งใหญ่ที่สุดของมนุษยชาติด้วยอาวุธ พาหนะ และอุปกรณ์ต่างๆ ครบทั้งหมดรวมถึงคอนเทนต์ปรับแต่งที่ดีที่สุดของ Year 1 และ 2</a>
         
          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238810/ss_73a21e43ec44cac9aab41d122a284582d194d352.1920x1080.jpg?t=1701356409" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238810/ss_0c20c45d2e00feae5b9edfb6526662cc3c669164.1920x1080.jpg?t=1701356409" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238810/ss_d1952d018415b94bed85a503713a05ab12a407d6.1920x1080.jpg?t=1701356409" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238810/ss_818562302f3d6fdcab1689e5618a52e4b53a71f6.1920x1080.jpg?t=1701356409" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238810/ss_1d38895ccc9beb342a0759fdaa7bd98a0c57d024.1920x1080.jpg?t=1701356409" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238810/ss_a933e1c44fa328825219907f1dd84718da671f28.1920x1080.jpg?t=1701356409" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
        </Slider>
      </div>
      <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[1280px]">
        <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Me} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Metro Exodus</h2>
              <p>รถไฟไปโคราช</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 712</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Metro"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Wf2} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Wolfenstein II: The New Colossus</h2>
              <p>ล้างบางนาซี</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,310</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/WFNC"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Bf1} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Battlefield 1</h2>
              <p>Ptsd simulator</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,099</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BFI"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Bf2042} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Battlefield™ 2042</h2>
              <p>รอแจกฟรีดีกว่า</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,599</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BF2042"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default BFV