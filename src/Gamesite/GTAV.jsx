import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Hd2 from "../component/pic/Hd2.jpg";
import Gs from "../component/pic/Gs.jpg";
import Rdr from "../component/pic/Rdr.jpg";
import Sd from "../component/pic/Sd.jpg";
import Kd from "../component/pic/Kd.jpg";
import Cp from "../component/pic/Cp.jpg";
import Grandtheft from '../component/Poster/Grandtheft.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};


const GTAV = () => {
  const [selectedEdition, setSelectedEdition] = useState('Premium Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 347'); // เก็บราคา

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
       <img src={Grandtheft} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
       
       {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
       <div className="ml-5">
         {/* ชื่อเกม */}
         <h1 className="text-4xl font-bold">Grand Theft Auto V</h1>
         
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
                     <a onClick={() => handleEditionChange('Premium Edition', '฿347')}>Premium Edition - ฿ 347</a>
                   </li>
                   <li>
                     <a onClick={() => handleEditionChange('Premium Edition & Megalodon Shark Card Bundle', '฿ 2,674')}>Deluxe Edition - ฿ 2,674</a>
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
           Grand Theft Auto V สำหรับพีซีมอบทางเลือกให้ผู้เล่นในการสำรวจโลกที่ได้รับรางวัลของ Los Santos และ Blaine County ด้วยความละเอียดสูงสุด 4k ขึ้นไป รวมถึงโอกาสที่จะได้สัมผัสกับเกมที่ทำงานที่ 60 เฟรมต่อวินาที</a>
        
         </div>
       </div>
     </div>

     {/* แสดง Slider ให้อยู่ตรงกลาง */}
     <div className="flex justify-center mb-10 shadow-2xl">
       <Slider {...settings} className="w-[1280px] h-[720px]">
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_e8cd9901cec9bc5e7c6b8a9dc3e746fa77988a26.1920x1080.jpg?t=1720472998" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_549709ca54069eb849986204adb0fe438853e48d.1920x1080.jpg?t=1720472998" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_d7f501f20ed23e2ee0e5e6b3c09922021c2f9aaa.1920x1080.jpg?t=1720472998" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_e65286ab9bba88c6d0d9ad30cf6b5d34578c51ce.1920x1080.jpg?t=1720472998" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_e929649b2b98ad76795d92d8489470bc5dbffddb.1920x1080.jpg?t=1720472998" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
         </div>
         <div className="w-[1280px] h-[720px] relative">
           <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_ff987bc8b943034c3bb989710b88dd7d629da783.1920x1080.jpg?t=1720472998" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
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


export default GTAV