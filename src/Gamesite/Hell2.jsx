import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Gtav from "../component/pic/Gtav.jpg";
import Grb from "../component/pic/Grb.jpg";
import Mf from "../component/pic/Mf.jpg";
import Ds from "../component/pic/Ds.jpg";
import Helldriver2 from '../component/Poster/Helldriver2.jpg'; // ปรับเป็น path ของรูปภาพจริง
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};


const Hell2 = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,290'); // เก็บราคา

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
    <img src={Helldriver2} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
    
    {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
    <div className="ml-5">
      {/* ชื่อเกม */}
      <h1 className="text-4xl font-bold">HELLDIVERS™ 2</h1>
      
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
                  <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,290')}>Standard Edition - ฿ 1,290</a>
                </li>
                <li>
                  <a onClick={() => handleEditionChange('Super Citizen Edition', '฿ 1,990')}>Super Citizen Edition - ฿ 1,990</a>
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
              <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link></div>
         </div>
        <a className='text-2xl mt-6'>แนวป้องกันสุดท้ายของกาแล็กซี เข้าร่วมเกณฑ์เป็นหนึ่งใน Helldivers แล้วไปร่วมต่อสู้เพื่ออิสรภาพท่ามกลางกาแล็กซีที่เต็มไปด้วยภยันตราย ในเกมยิงมุมมองบุคคลที่สามซึ่งทั้งรวดเร็ว บ้าคลั่ง และดุเดือดเกมนี้</a>
     
      </div>
    </div>
  </div>

  {/* แสดง Slider ให้อยู่ตรงกลาง */}
  <div className="flex justify-center mb-10 shadow-2xl">
    <Slider {...settings} className="w-[1280px] h-[720px]">
      <div className="w-[1280px] h-[720px] relative">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_0c79f56fc7be1bd0102f2ca1c92c8f0900daf4fb.1920x1080.jpg?t=1724260543" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
      </div>
      <div className="w-[1280px] h-[720px] relative">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_8949ed7dd24a02d5ea13b08fc5c04fab400dc4bd.1920x1080.jpg?t=1724260543" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
      </div>
      <div className="w-[1280px] h-[720px] relative">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_50afbbc4d811c38fe9f64c1fc8d7eb9d9da6d24c.1920x1080.jpg?t=1724260543" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
      </div>
      <div className="w-[1280px] h-[720px] relative">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_cb276fe9f0b09683bdbc496f82b405dbe0ffa1f1.1920x1080.jpg?t=1724260543" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
      </div>
      <div className="w-[1280px] h-[720px] relative">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_8f4af550ecbee08abb616b12cbb3896174dce153.1920x1080.jpg?t=1724260543" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
      </div>
      <div className="w-[1280px] h-[720px] relative">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_3b08a991443164a65f84f1bd9f1363e6c2ec4581.1920x1080.jpg?t=1724260543" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
      </div>
    </Slider>
  </div>
  <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
  <div className="flex justify-center items-center mt-10 mb-10">
    <div className="flex space-x-4 w-[1280px]">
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
                  <Link to="/Co_op">สยองขวัญ</Link>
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
              <img src={Grb} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">
                {" "}
                Tom Clancy's Ghost Recon® Breakpoint
              </h2>
              <p>ผีจุดแตก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Co_op">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,600 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Ghost"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Mf} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Mafia: Definitive Edition</h2>
              <p>มาเฟียซิตี้ดาวโหลดฟอฟรี</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 969 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/MFD"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
           <div className="card card-compact bg-base-100 w-full shadow-xl">
           <figure>
             <img src={Gtav} />
           </figure>
           <div className="card-body">
             <h2 className="card-title">Grand Theft Auto V</h2>
             <p>เกรียน เทพ อัตโนมัติ</p>
             <div className="card-actions justify-start">
               <div className="badge badge-outline">
                 <Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link>
               </div>
               <div className="badge badge-outline">
                 <Link to="/Openw">ท่องโลกกว้าง</Link>
               </div>
             </div>
             <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
               <h1>฿ 347 </h1>
             </div>
             <div className="card-actions justify-end">
             <Link to="/GTAV"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default Hell2