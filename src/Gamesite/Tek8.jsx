import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Tekken8 from '../component/Poster/Tekken8.jpg'; 
import Kd from "../component/pic/Kd.jpg";
import Cp from "../component/pic/Cp.jpg";
import Fo4 from "../component/pic/Fo4.jpg";
import Er from "../component/pic/Er.jpg";
import St6 from "../component/pic/St6.jpg";
import Mk1 from "../component/pic/Mk1.jpg";
import Jojo from "../component/pic/Jojo.jpg";
import In2 from "../component/pic/In2.jpg";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};
const Tek8 = () => {
  // สร้าง state สำหรับเก็บ Edition ที่เลือกและราคา
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,990'); // เก็บราคา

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
        <img src={Tekken8} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
        
        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold">TEKKEN 8</h1>
          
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
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,990')}>Standard Edition - ฿ 1,990</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Deluxe Edition ', '฿ 2,990')}>Deluxe Edition - ฿ 2,990</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Ultimate Edition', '฿ 3,290')}>Ultimate Edition - ฿ 3,290</a>
                    </li>
                    {/* <li>
                      <a onClick={() => handleEditionChange('Ultimate Edition', '฿ 3,389')}>Ultimate Edition - ฿ 3,389</a>
                    </li> */}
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
            <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Storytelling">เน้นการเล่าเรื่อง</Link></div>
     
             </div>
            <a className='text-2xl mt-6'>TEKKEN 8 ผลงานใหม่ล่าสุดจากซีรีส์ TEKKEN สุดยอดเกมต่อสู้ 3D พบกับการปะทะกันอย่างเร้าใจระหว่างตัวละครทั้งหมด 32 ตัว เปิดฉากใหม่สำหรับตำนานของ TEKKEN พร้อมสนุกไปกับ การต่อสู้อันเร้าใจสุดตระการตาที่สุดในประวัติศาสตร์ของซีรีส์!</a>
         
          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_99dabe34abc0f92adc39d7099908c9540be7eb3f.1920x1080.jpg?t=1721948818" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_62e6ec252bc1a641e8e42dba07f23631d5da85e6.1920x1080.jpg?t=1721948818" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_bbd38a5fe748ec966cbc85ffcd4931f0f2da8ffd.1920x1080.jpg?t=1721948818" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_7c55021d3ba8e4f14c6d9dbea9f19d9b7665d5f0.1920x1080.jpg?t=1721948818" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_b0b4c57e786656b4232b9ec51f3e04f73e88d843.1920x1080.jpg?t=1721948818" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_853e5ffd8d75e9b5aa171e0b332d026866e1b5af.1920x1080.jpg?t=1721948818" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
        </Slider>
      </div>
      <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
      <div className="flex justify-center items-center mt-10">
        <div className="flex space-x-4 w-[1280px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={St6} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Street fighter 6</h2>
              <p>เตะๆต่อย สอยหน้าและตะโกนว่าฮาโดวเคน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fighting_game">ต่อสู้</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,929</h1>
              </div>
              <div className="card-actions justify-end">
                <Link to="/ST6">
      
                  <button className="btn btn-primary">Buy Now</button>
                </Link>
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
              <img src={Jojo} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">
                JoJo's Bizarre Adventure: All-Star Battle R
              </h2>
              <p>รีเควี่ยมหนาาา</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fighting_game">ต่อสู้</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,490</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/JoJo"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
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
        </div>
      </div>
      
      <div className="card-actions justify-end mt-10 mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
      </div>   
      </div>
              
  )
}

export default Tek8