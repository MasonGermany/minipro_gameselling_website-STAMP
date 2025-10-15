import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Me from "../component/pic/Me.jpg";
import Wf2 from "../component/pic/Wf2.jpg";
import Bf1 from "../component/pic/Bf1.jpg";
import Bfv from "../component/pic/Bfv.jpg";
import RAINBOWSIX from '../component/Poster/RAINBOWSIX.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const RB6S = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 569'); // เก็บราคา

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
        <img src={RAINBOWSIX} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
        
        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold">Tom Clancy's Rainbow Six® Siege</h1>
          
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
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 569')}>Standard Edition - ฿ 569</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Deluxe Edition', '฿ 860')}>Deluxe Edition - ฿ 860</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Operator Edition', '฿ 2,000')}>Operator Edition - ฿ 2,000</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Ultimate Edition', '฿ 2,570')}>Ultimate Edition - ฿ 2,570</a>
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
                  <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link></div>
               
             </div>
            <a className='text-2xl mt-6'>ทอม แคลนซีส์ เรนโบว์ซิกส์ ซีจ เป็นเกมยิงแนวกลยุทธ์แบบทีมชั้นยอด ที่การวางแผนและปฏิบัติการที่เหนือชั้นจะนำไปสู่ชัยชนะ</a>
         
          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/ss_3eff8247a59ebc718e87753fd17c4d0321f03ebc.1920x1080.jpg?t=1719504498" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/ss_6e399172cedcb7289017371b9516acb1e774330c.1920x1080.jpg?t=1719504498" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/ss_39e8d35eea7d67d74e84a6de48c351512c64ec86.1920x1080.jpg?t=1719504498" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/ss_5f886d728ff95bbcba1cc4ec5201880c8a65d4cc.1920x1080.jpg?t=1719504498" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/ss_59b72c73fe8cc82b251dab737201d7655bb4c12b.1920x1080.jpg?t=1719504498" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/ss_7347e30053d05958ff1d76da9d5be6b112af8e16.1920x1080.jpg?t=1719504498" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
        </Slider>
      </div>
      <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[1280px]">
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
                <h1>฿ 712</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Metro"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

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

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Bf1} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Battlefield 1</h2>
              <p>Ptsd simulator</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,099</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BFI"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Bfv} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Battlefield V</h2>
              <p>สงครามโลกครั้งที่ 2ในโลกคู่ขนาน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,399</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BFV"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default RB6S