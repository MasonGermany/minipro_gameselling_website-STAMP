import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Fm24 from "../component/pic/Fm24.jpg";
import Nba from "../component/pic/Nba.jpg";
import Ww from "../component/pic/Ww.jpg";
import Fc24 from "../component/pic/Fc24.jpg";

import GOLFWF from '../component/Poster/GOLFWF.jpg';
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const Golff = () => {const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 450'); // เก็บราคา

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
       <img src={GOLFWF} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
       
       {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
       <div className="ml-5">
         {/* ชื่อเกม */}
         <h1 className="text-4xl font-bold">Golf With Your Friends</h1>
         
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
                     <a onClick={() => handleEditionChange('Standard Edition', '฿ 450')}>Standard Edition - ฿ 450</a>
                   </li>
                   <li>
                     <a onClick={() => handleEditionChange('Starter Edition', '฿ 720')}>Starter Edition - ฿ 720</a>
                   </li>
                   <li>
                     <a onClick={() => handleEditionChange('Ultimate Edition', '฿ 1,499')}>Ultimate Edition - ฿ 1,499</a>
                   </li>
                   <li>
                     <a onClick={() => handleEditionChange('Complete the Set', '฿ 2,017')}>Complete the Set - ฿ 2,017</a>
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
                 <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Sport">กีฬา</Link></div>
            </div>
           <a className='text-2xl mt-6'>
           ทำไมต้องมีเพื่อนถ้าไม่เล่นกอล์ฟ... กับเพื่อน ๆ ของคุณ! ไม่มีอะไรที่ไร้ขอบเขตเมื่อคุณลงเล่นในสนามที่เต็มไปด้วยมินิกอล์ฟที่รวดเร็ว น่าตื่นเต้น พร้อมๆ กันสำหรับผู้เล่นสูงสุด 12 คน!</a>
        
         </div>
       </div>
     </div>

     {/* แสดง Slider ให้อยู่ตรงกลาง */}
     <div className="flex justify-center mb-10 shadow-2xl">
       <Slider {...settings} className="w-[1280px] h-[720px]">
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/ss_db651179701c4c78f89448506f6fe177585d28a7.1920x1080.jpg?t=1718962902" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/ss_ca58d6c760d172df3875d9634ca35703d73a4d05.1920x1080.jpg?t=1718962902" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/ss_91d45c28c463c2fc5d4d28f15f900e2456ccf73c.1920x1080.jpg?t=1718962902" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/ss_af779fcd049a35140f47ff8781eec8d0e5d7d7bd.1920x1080.jpg?t=1718962902" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/ss_435a6e64a3c523f60905dfdfc99833ae8497b1a6.1920x1080.jpg?t=1718962902" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/ss_eab882834b54a0a3eb89b4a658b72596f364e9e0.1920x1080.jpg?t=1718962902" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
       </Slider>
     </div>
     <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
     <div className="flex justify-center items-center mt-10 mb-10">
       <div className="flex space-x-4 w-[1280px]">
       <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Fm24} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Football Manager 2024</h2>
              <p>สวมบทบาทเป็นโค้ชเท่ง</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,499 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/FM2024"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Nba} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">NBA 2K24</h2>
              <p>ยูอามายซันไชน์</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,490 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/NBA2024"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
   
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ww} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">WWE 2K24</h2>
              <p>Rk000000</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fighting_game">ต่อสู้</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,499 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/WWE24"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Fc24} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">EA SPORTS FC™ 24</h2>
              <p>เอ็มปัปเป้บวกแปด</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 549 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/EAFC24"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default Golff