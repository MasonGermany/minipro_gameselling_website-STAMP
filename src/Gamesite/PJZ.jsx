import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Ck from "../component/pic/Ck.jpg";
import Pz from "../component/pic/Pz.jpg";
import Day7 from "../component/pic/Day7.jpg";
import Sf from "../component/pic/Sf.jpg";

import PROJECTBOY from '../component/Poster/PROJECTBOY.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};


const PJZ = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 400'); // เก็บราคา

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
       <img src={PROJECTBOY} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
       
       {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
       <div className="ml-5">
         {/* ชื่อเกม */}
         <h1 className="text-4xl font-bold">Project Zomboid</h1>
         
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
                     <a onClick={() => handleEditionChange('Standard Edition', '฿ 400')}>Standard Edition - ฿ 400</a>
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
                 <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Survivor">เอาชึวิตรอด</Link></div>
                 <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Horror">สยองขวัญ</Link></div>
                 
            </div>
           <a className='text-2xl mt-6'>   
           

           Project Zomboid คือสุดยอดแห่งการเอาชีวิตรอดจากซอมบี้ คนเดียวหรือเป็น MP: คุณปล้น สร้าง ประดิษฐ์ ต่อสู้ ทำฟาร์ม และตกปลาเพื่อเอาชีวิตรอด ชุดทักษะ RPG แบบฮาร์ดคอร์ แผนที่ขนาดใหญ่ แซนด์บ็อกซ์ที่ปรับแต่งได้จำนวนมาก และแรคคูนฝึกสอนสุดน่ารักกำลังรอคอยผู้ที่ไม่ระวัง แล้วจะตายยังไงล่ะ? ก็แค่กัด..</a>
        
         </div>
       </div>
     </div>

     {/* แสดง Slider ให้อยู่ตรงกลาง */}
     <div className="flex justify-center mb-10 shadow-2xl">
       <Slider {...settings} className="w-[1280px] h-[720px]">
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/ss_d4a0f78dc94273c7f0eedc186569efc091387066.1920x1080.jpg?t=1691508011" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/ss_eca8be032b3f5508bf5bea74cfbc823a4df047ce.1920x1080.jpg?t=1691508011" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/ss_7300ecc70342b6fcbdf39b6f9ff4c408066f8fc2.1920x1080.jpg?t=1691508011" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/ss_eb1862af5109e4658e2538d897cbd16b87ad1818.1920x1080.jpg?t=1691508011" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/ss_3b21d79855804e2a73468328a8fd18df0d238a2a.1920x1080.jpg?t=1691508011" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/ss_507e952789822b69868d768e1e4476946f37b1fb.1920x1080.jpg?t=1691508011" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
       </Slider>
     </div>
     <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
     <div className="flex justify-center items-center mt-10 mb-10">
       <div className="flex space-x-4 w-[1280px]">
       <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ck} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Core Keeper</h2>
              <p>ผจญภัยโลกใต้ดิน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 399 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/CK"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Day7} />
            </figure>

            <div className="card-body">
              <h2 className="card-title">7 Days to Die</h2>
              <p>7 วันอันตราย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Co_op">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 809</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/DAY7"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Sf} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Sons Of The Forest</h2>
              <p>ป่าสยองของคนฮอตก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>

                <div className="badge badge-outline">
                  <Link to="/Horror">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 590 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/SOF"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ck} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Core Keeper</h2>
              <p>ผจญภัยโลกใต้ดิน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 399 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/CK"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default PJZ