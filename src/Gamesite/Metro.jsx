import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Fo4 from "../component/pic/Fo4.jpg";
import Gs from "../component/pic/Gs.jpg";
import Ds from "../component/pic/Ds.jpg";
import Wf2 from "../component/pic/Wf2.jpg";
import METROEXO from '../component/Poster/METROEXO.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const Metro = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 712'); // เก็บราคา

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
      <img src={METROEXO} className="w-[420px] h-auto object-cover rounded-lg" />
      
      {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
      <div className="ml-5">
        {/* ชื่อเกม */}
        <h1 className="text-4xl font-bold">Metro Exodus</h1>
        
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
                    <a onClick={() => handleEditionChange('Standard Edition', '฿ 712')}>Standard Edition - ฿ 712</a>
                  </li>
                  <li>
                    <a onClick={() => handleEditionChange(' Gold Edition', '฿ 949')}> Gold Edition - ฿ 949</a>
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
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link></div>
                <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
           </div>
          <a className='text-2xl mt-6'>
          

          
หลบหนีจากซากปรักหักพังของรถไฟใต้ดินมอสโก และเริ่มต้นการเดินทางอันยิ่งใหญ่ที่ทอดยาวข้ามทวีปผ่านถิ่นทุรกันดารของรัสเซียหลังโลกล่มสลาย สำรวจระดับอันกว้างใหญ่ที่ไม่เป็นเส้นตรง ปล่อยตัวเองไปกับประสบการณ์การเอาชีวิตรอดแบบแซนด์บ็อกซ์ที่ดื่มด่ำ และติดตามเรื่องราวที่น่าตื่นเต้น</a>
       
        </div>
      </div>
    </div>

    {/* แสดง Slider ให้อยู่ตรงกลาง */}
    <div className="flex justify-center mb-10 shadow-2xl">
      <Slider {...settings} className="w-[1280px] h-[720px]">
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/ss_f0297eacbfb4266f311a8cb4137e4ef8b7cdd00b.1920x1080.jpg?t=1724941127" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/ss_7ef17676a804b0d646c38583ba0f68f33b3f3d9e.1920x1080.jpg?t=1724941127" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/ss_23815433fdd4a63064da79222fdefb569eeafaba.1920x1080.jpg?t=1724941127" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/ss_a142b2ad182bce7032a9a3d46216080feb76a3f6.1920x1080.jpg?t=1724941127" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/ss_76733d65d429aed586ef02772297efbf8bf45a22.1920x1080.jpg?t=1724941127" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/ss_f0f073a59827827ab32960ae280f178b4d89732b.1920x1080.jpg?t=1724941127" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
    
    
      </Slider>
    </div>
    <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
    <div className="flex justify-center items-center mt-10 mb-10">
      <div className="flex space-x-4 w-[1280px]">
      <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Fo4} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Fallout 4</h2>
              <p>หลับไป 200 ปี ตื่นมาอีกทีโลกไม่เหมือนเดิม</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 660</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Fall4"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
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
                  <Link to="/Horror">สยองขวัญ</Link>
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
      </div>
    </div>
    
    <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
    </div>   
    </div>
            
);
};

export default Metro