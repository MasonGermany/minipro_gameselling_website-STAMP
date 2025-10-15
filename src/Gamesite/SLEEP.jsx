import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Hd2 from "../component/pic/Hd2.jpg";
import Gs from "../component/pic/Gs.jpg";
import Rdr from "../component/pic/Rdr.jpg";
import Gtav from "../component/pic/Gtav.jpg";
import Mf from "../component/pic/Mf.jpg";
import Cp from "../component/pic/Cp.jpg";
import SLEEPDOG from '../component/Poster/SLEEPDOG.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const SLEEP = () => {
  const [selectedEdition, setSelectedEdition] = useState('Definitive Edition' ); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 559'); // เก็บราคา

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
       
     
       <img src={SLEEPDOG} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
       
       {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
       <div className="ml-5">
         {/* ชื่อเกม */}
         <h1 className="text-4xl font-bold">Sleeping Dogs</h1>
         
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
                     <a onClick={() => handleEditionChange('Definitive Edition', '฿559')}> Definitive Edition -<s> ฿ 559</s>฿ 83</a>
                   </li>
                  
              
                 </ul>
               </div>
               
               {/* แสดงราคา */}
               {selectedEdition && (
                 <div className="w-[400px]">
                   <p className="text-2xl text-end">{selectedEdition} <s>{price}</s> ฿ 83</p>
                 </div>
               )}
             </div>
           </div>
           
           {/* ปุ่มสั่งซื้อ */}
           <a className="btn btn-ghost rounded-btn text-2xl mt-5 bg-green-700">สั่งซื้อเลย</a>
           <div className="card-actions justify-center mt-7">
                 
                 <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
            </div>
           <a className='text-2xl mt-6'>
          
The Definitive Edition ของเกมผจญภัยแอ็กชั่นผจญภัยในโลกกว้างที่ได้รับรางวัลชนะเลิศ ได้รับการปรับปรุงใหม่ สร้างใหม่ และปรับปรุงใหม่สำหรับคนรุ่นใหม่ ด้วย DLC ทั้งหมดที่มีอยู่ก่อนหน้านี้และการปรับปรุงด้านเทคโนโลยีและภาพมากมาย ฮ่องกงจึงไม่เคยรู้สึกมีชีวิตชีวาขนาดนี้มาก่อน</a>
        
         </div>
       </div>
     </div>

     {/* แสดง Slider ให้อยู่ตรงกลาง */}
     <div className="flex justify-center mb-10 shadow-2xl">
       <Slider {...settings} className="w-[1280px] h-[720px]">
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/307690/ss_179f4e531f1c03656196eab16ac671cbd8a69428.1920x1080.jpg?t=1602800785" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/307690/ss_a4681f10ebee79a31369504b17303f476ca84a45.1920x1080.jpg?t=1602800785" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/307690/ss_87fe1db301f3dd14715e850ddfbfed8d966361b7.1920x1080.jpg?t=1602800785" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/307690/ss_b95dac11d759c330a6329f99f86b493db7ef2c97.1920x1080.jpg?t=1602800785" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/307690/ss_d23b91a8bc52ed157cbd08e743a104faf4914fcf.1920x1080.jpg?t=1602800785" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/307690/ss_227d1c3795101ab7b373698890960e4ee55b4aba.1920x1080.jpg?t=1602800785" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
       </Slider>
     </div>
     <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
     <div className="flex justify-center items-center mt-10 mb-10">
       <div className="flex space-x-4 w-[1280px]">
       <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Rdr} />
            </figure>
            <div className="card-body">
              <h2 className="card-title"> Red Dead Redemption 2</h2>
              <p>คุณเป็นคนดีนะ อาเธอร์ มอร์แกน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,599 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/RDR2"> <button className="btn btn-primary">Buy Now</button></Link>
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
                <h1>฿ 347</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/GTAV"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
<div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
            <div className="relative">
              <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">
                -80%
              </span>
              <figure>
                <img src={Gs} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">Goat Simulator</h2>
                <p>แพะแบะๆ</p>
                <div className="card-actions justify-start">
                  <div className="badge badge-outline">
                    <Link to="/Openw">ท่องโลกกว้าง</Link>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                  <h1>
                    <s>฿ 220 </s>&nbsp;฿ 44{" "}
                  </h1>
                </div>
                <div className="card-actions justify-end">
                <Link to="/GS"> <button className="btn btn-primary">Buy Now</button></Link>
                </div>
              </div>
            </div></div>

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
                <h1>฿ 969</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/MFD"> <button className="btn btn-primary">Buy Now</button></Link>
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


export default SLEEP