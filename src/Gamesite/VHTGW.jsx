import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Tk8 from "../component/pic/Tk8.jpg";
import Gt from "../component/pic/Gt.jpg";
import Me from "../component/pic/Me.jpg";
import Gtav from "../component/pic/Mf.jpg";
import Mf from "../component/pic/Mf.jpg";
import Cp from "../component/pic/Cp.jpg";
import VALIANTHEART from '../component/Poster/VALIANTHEART.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const VHTGW = () => { const [selectedEdition, setSelectedEdition] = useState('Standard Edition' ); // เก็บ Edition ที่เลือก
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
       
     
       <img src={VALIANTHEART} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
       
       {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
       <div className="ml-5">
         {/* ชื่อเกม */}
         <h1 className="text-4xl font-bold">Valiant Hearts: The Great War</h1>
         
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
                     <a onClick={() => handleEditionChange('Standard Edition', '฿ 400')}> Standard Edition -<s> ฿ 400</s>฿ 100</a>
                   </li>
                  
              
                 </ul>
               </div>
               
               {/* แสดงราคา */}
               {selectedEdition && (
                 <div className="w-[400px]">
                   <p className="text-2xl text-end">{selectedEdition} <s>{price}</s> ฿ 100</p>
                 </div>
               )}
             </div>
           </div>
           
           {/* ปุ่มสั่งซื้อ */}
           <a className="btn btn-ghost rounded-btn text-2xl mt-5 bg-green-700">สั่งซื้อเลย</a>
           <div className="card-actions justify-center mt-7">
                 
                 <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/">เน้นการเล่าเรื่อง</Link></div>
            </div>
           <a className='text-2xl mt-6'>
          

           Valiant Hearts: The Great War เป็นเรื่องราวของโชคชะตาที่ข้าม 4 ประการและความรักที่แตกสลายในโลกที่แตกสลาย ดำดิ่งสู่การผจญภัยในหนังสือการ์ตูนแอนิเมชัน 2 มิติ ที่ผสมผสานการสำรวจ แอ็กชั่น และปริศนาเข้าด้วยกัน หลงทางกลางสนามเพลาะ เล่นเป็นคนแปลกหน้าทั้ง 4 คน</a>
        
         </div>
       </div>
     </div>

     {/* แสดง Slider ให้อยู่ตรงกลาง */}
     <div className="flex justify-center mb-10 shadow-2xl">
       <Slider {...settings} className="w-[1280px] h-[720px]">
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/260230/ss_6cd2a0530ea5d414111862229bc6950299a4adf1.1920x1080.jpg?t=1680017715" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/260230/ss_88c75a83f3e0da0f1fef1fea395b2024a0a8edd1.1920x1080.jpg?t=1680017715" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/260230/ss_b171fd8557a7d4846de2c720204414bec2c8bbb4.1920x1080.jpg?t=1680017715" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/260230/ss_2bb1fe8f53d8973a8b5fd307a624f192f833b646.1920x1080.jpg?t=1680017715" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/260230/ss_743a103dc189158da23e608576b2e7f88ee9c031.1920x1080.jpg?t=1680017715" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/260230/ss_97c068af9a21b7ab7db2a4e683581893ac2660f5.1920x1080.jpg?t=1680017715" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
       </Slider>
     </div>
     <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
     <div className="flex justify-center items-center mt-10 mb-10">
       <div className="flex space-x-4 w-[1280px]">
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
                <h1>฿ 1,990 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Tek8"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Gt} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Ghost of Tsushima</h2>
              <p>เกียรติยศและศักดิ์ศรี</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,699 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/GHOST"> <button className="btn btn-primary">Buy Now</button></Link>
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
                <h1>฿ 712 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Metro"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default VHTGW