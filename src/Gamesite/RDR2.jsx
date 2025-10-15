import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Hd2 from "../component/pic/Hd2.jpg";
import Gs from "../component/pic/Gs.jpg";
import Gtav from "../component/pic/Gtav.jpg";
import Sd from "../component/pic/Sd.jpg";
import Reddead22 from '../component/Poster/Reddead22.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};
const RDR2 = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,599'); // เก็บราคา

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
      <img src={Reddead22} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
      
      {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
      <div className="ml-5">
        {/* ชื่อเกม */}
        <h1 className="text-4xl font-bold">Red Dead Redemption 2</h1>
        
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
                    <a onClick={() => handleEditionChange('Standard edition', '฿1,599')}>Standard edition - ฿ 1,599</a>
                  </li>
                  <li>
                    <a onClick={() => handleEditionChange('Ultimate Edition', '฿ 2,674')}>Ultimate Edition - ฿ 2,490</a>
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
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link></div>
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
           </div>
          <a className='text-2xl mt-6'>
          
RDR2 ได้รับรางวัลเกมแห่งปีมากกว่า 175 รางวัลและได้รับคะแนนสมบูรณ์แบบมากกว่า 250 คะแนน เป็นเรื่องราวมหากาพย์ของอาชญากร Arthur Morgan และแก๊ง Van der Linde ผู้โด่งดังที่กำลังหลบหนีไปทั่วอเมริกาในยุครุ่งอรุณของยุคสมัยใหม่ รวมถึงการเข้าถึงโลกแห่งการใช้ชีวิตร่วมกันของ Red Dead Online</a>
       
        </div>
      </div>
    </div>

    {/* แสดง Slider ให้อยู่ตรงกลาง */}
    <div className="flex justify-center mb-10 shadow-2xl">
      <Slider {...settings} className="w-[1280px] h-[720px]">
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.1920x1080.jpg?t=1720558643" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.1920x1080.jpg?t=1720558643" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e.1920x1080.jpg?t=1720558643" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_4ce07ae360b166f0f650e9a895a3b4b7bf15e34f.1920x1080.jpg?t=1720558643" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_d1a8f5a69155c3186c65d1da90491fcfd43663d9.1920x1080.jpg?t=1720558643" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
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
      </div>
    </div>
    
    <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
    </div>   
    </div>
            
);
};

export default RDR2