import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Tk8 from "../component/pic/Tk8.jpg";
import Mk1 from "../component/pic/Mk1.jpg";
import Pa from "../component/pic/Pa.jpg";
import In2 from "../component/pic/In2.jpg";
import Kd from "../component/pic/Kd.jpg";
import Cp from "../component/pic/Cp.jpg";
import Injustice from '../component/Poster/Injustice.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};
const Injus = () => {
   // สร้าง state สำหรับเก็บ Edition ที่เลือกและราคา
   const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
   const [price, setPrice] = useState('฿ 579'); // เก็บราคา
 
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
       <img src={Injustice} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
       
       {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
       <div className="ml-5">
         {/* ชื่อเกม */}
         <h1 className="text-4xl font-bold">Injustice™ 2</h1>
         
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
                     <a onClick={() => handleEditionChange('Standard Edition', '฿ 579')}>Standard Edition - ฿ 579</a>
                   </li>
                   <li>
                     <a onClick={() => handleEditionChange('Legendary Edition', '฿ 1,950')}>Legendary Edition - ฿ 1,950</a>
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
                 <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Fighting_game">ต่อสู้</Link></div>
                
            </div>
           <a className='text-2xl mt-6'>
           สร้างและเพิ่มพลังให้กับเวอร์ชันที่ดีที่สุดของตำนาน DC ที่คุณชื่นชอบใน INJUSTICE 2 นี่คือตำนานของคุณ การเดินทางของคุณ ความอยุติธรรมของคุณ</a>
        
         </div>
       </div>
     </div>

     {/* แสดง Slider ให้อยู่ตรงกลาง */}
     <div className="flex justify-center mb-10 shadow-2xl">
       <Slider {...settings} className="w-[1280px] h-[720px]">
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/627270/ss_5d23a78b6a43cc6cea92166b101bd28351030f59.1920x1080.jpg?t=1708021375" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/627270/ss_297cb766d40b263bd630ac48abb3fafc6a221987.1920x1080.jpg?t=1708021375" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/627270/ss_2220435653ad0bc7fe6d512dca5e542521be2dfb.1920x1080.jpg?t=1708021375" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/627270/ss_2741de8db31cc5be3e822a6bfa7f6cf4cd7f4db4.1920x1080.jpg?t=1708021375" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/627270/ss_abb8dfc644189fc4effe7f8f6b4669c1f5465968.1920x1080.jpg?t=1708021375" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/627270/ss_e497c85cc8db9896fe28849c1423f00764f87831.1920x1080.jpg?t=1708021375" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
       </Slider>
     </div>
     <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
     <div className="flex justify-center items-center mt-10 mb-10">
       <div className="flex space-x-4 w-[1280px]">
       <div className="card card-compact bg-base-100 w-full shadow-xl">
           <figure>
             <img src={In2} />
           </figure>
           <div className="card-body">
             <h2 className="card-title"> Injustice™ 2</h2>
             <p>DC ซํดกันนัว</p>
             <div className="card-actions justify-start">
               <div className="badge badge-outline">
                 <Link to="/Fighting_game">ต่อสู้</Link>
               </div>
             </div>
             <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
               <h1>฿ 579</h1>
             </div>
             <div className="card-actions justify-end">
             <Link to="/Injus"> <button className="btn btn-primary">Buy Now</button></Link>
             </div>
           </div>
         </div>
         <div className="card card-compact bg-base-100 w-full shadow-xl">
           <figure>
             <img src={Tk8} />
           </figure>
           <div className="card-body">
             <h2 className="card-title">Tekken 8</h2>
             <p>ทรพี Figthing</p>
             <div className="card-actions justify-start">
               <div className="badge badge-outline">
                 <Link to="/Fighting_game">ต่อสู้</Link>
               </div>
               <div className="badge badge-outline">
                 <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
               </div>
             </div>
             <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
               <h1>฿ 1,990</h1>
             </div>
             <div className="card-actions justify-end">
             <Link to="/Tek8"> <button className="btn btn-primary">Buy Now</button></Link>
             </div>
           </div>
         </div>

         <div className="card card-compact bg-base-100 w-full shadow-xl">
           <figure>
             <img src={Mk1} />
           </figure>
           <div className="card-body">
             <h2 className="card-title">Mortal kombat 1</h2>
             <p>โหดเลือดสาดเอากันให้ตายไปข้าง</p>
             <div className="card-actions justify-start">
               <div className="badge badge-outline">
                 <Link to="/Fighting_game">ต่อสู้</Link>
               </div>
             </div>
             <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
               <h1>฿ 1,790</h1>
             </div>
             <div className="card-actions justify-end">
             <Link to="/MotK1"> <button className="btn btn-primary">Buy Now</button></Link>
             </div>
           </div>
         </div>

         <div className="card card-compact bg-base-100 w-full shadow-xl">
           <figure>
             <img src={Pa} />
           </figure>
           <div className="card-body">
             <h2 className="card-title">Party animals</h2>
             <p>เเมว หมา หมู มาสู้กัน</p>
             <div className="card-actions justify-start">
               <div className="badge badge-outline">
                 <Link to="/Fighting_game">ต่อสู้</Link>
               </div>
             </div>
             <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
               <h1>฿ 439</h1>
             </div>
             <div className="card-actions justify-end">
             <Link to="/Party"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default Injus