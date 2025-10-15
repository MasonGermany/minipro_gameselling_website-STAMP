import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Rdr from "../component/pic/Rdr.jpg";
import Gs from "../component/pic/Gs.jpg";
import Gtav from "../component/pic/Gtav.jpg";
import Sd from "../component/pic/Sd.jpg";
import MAFIADEF from '../component/Poster/MAFIADEF.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};
const MFD = () => {  const [selectedEdition, setSelectedEdition] = useState('Definitive Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 969'); // เก็บราคา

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
      <img src={MAFIADEF} className="w-[420px] h-auto object-cover rounded-lg" />
      
      {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
      <div className="ml-5">
        {/* ชื่อเกม */}
        <h1 className="text-4xl font-bold">Mafia: Definitive Edition</h1>
        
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
                    <a onClick={() => handleEditionChange('Definitive Edition', '฿ 969')}>Definitive Edition - ฿ 969</a>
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
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
           </div>
          <a className='text-2xl mt-6'>
          

          การปะทะกันโดยไม่ได้ตั้งใจกับกลุ่มคนร้ายทำให้คนขับแท็กซี่ ทอมมี่ แองเจโล เข้าสู่โลกแห่งกลุ่มอาชญากร ในตอนแรกรู้สึกไม่สบายใจที่ต้องอยู่กับครอบครัว Salieri แต่รางวัลก็ใหญ่เกินกว่าจะเพิกเฉยได้</a>
       
        </div>
      </div>
    </div>

    {/* แสดง Slider ให้อยู่ตรงกลาง */}
    <div className="flex justify-center mb-10 shadow-2xl">
      <Slider {...settings} className="w-[1280px] h-[720px]">
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030840/ss_f531c551d9794deafc1e45421b70e8d4c254aaca.1920x1080.jpg?t=1724260178" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030840/ss_53523304d2d0f9846c9c27059334629e8a83144e.1920x1080.jpg?t=1724260178" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030840/ss_010d8fc827531edf76010106acb78a75188db373.1920x1080.jpg?t=1724260178" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030840/ss_b78562d5fd27b42dc22b49c03c4d0bb5c0a2f043.1920x1080.jpg?t=1724260178" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030840/ss_a542b5e16973c6681192977fb0942e3dfe5b21de.1920x1080.jpg?t=1724260178" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
    
      </Slider>
    </div>
    <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
    <div className="flex justify-center items-center mt-10 mb-10">
      <div className="flex space-x-4 w-[1280px]">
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
<span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">-85%</span>
 <figure>
   <img
     src={Sd}
   />
 </figure>
 <div className="card-body">
   <h2 className="card-title">Sleeping Dogs</h2>
   <p>หมาหลับ</p>
   <div className="card-actions justify-start">
   <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
     
   </div>
   <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1><s>฿ 559 </s>&nbsp;฿ 83 </h1></div>
   <div className="card-actions justify-end">
   <Link to="/SLEEP"> <button className="btn btn-primary">Buy Now</button></Link>
   </div>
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
      </div>
    </div>
    
    <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
    </div>   
    </div>
            
);
};


export default MFD