import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Tk8 from "../component/pic/Tk8.jpg";
import Mk1 from "../component/pic/Mk1.jpg";
import In2 from "../component/pic/In2.jpg";
import Jojo from "../component/pic/Jojo.jpg";
import Partyanimal from '../component/Poster/Partyanimal.jpg'; // ปรับเป็น path ของรูปภาพจริง
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const Party = () => {
    // สร้าง state สำหรับเก็บ Edition ที่เลือกและราคา
    const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
    const [price, setPrice] = useState('฿ 439'); // เก็บราคา
  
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
        <img src={Partyanimal} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />
        
        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold"> Party Animals</h1>
          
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
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,929')}>Standard Edition - ฿ 439</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Deluxe Edition', '฿ 659')}>Deluxe Edition - ฿ 659</a>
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
            ต่อสู้กับเพื่อนของคุณในฐานะลูกสุนัข ลูกแมว และสิ่งมีชีวิตคลุมเครืออื่น ๆ ใน PARTY ANIMALS! ออกไปเล่นกับเพื่อนๆ ของคุณจากระยะไกล หรือรวมกลุ่มกันเพื่อความสนุกสนานวุ่นวายบนหน้าจอเดียวกัน โต้ตอบกับโลกภายใต้เครื่องมือฟิสิกส์ที่สมจริงของเรา ฉันพูดถึง PUPPIES หรือไม่?</a>
         
          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/ss_8e94798e534258495fac45dea567204155162673.1920x1080.jpg?t=1719555296" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/ss_18fa4ea184c84befeef65bc4518aa26f4084c6c0.1920x1080.jpg?t=1719555296" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/ss_3654155c149e7afed026e2fafc4af5059a80eb6e.1920x1080.jpg?t=1719555296" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/ss_9301cd94cdc15a1246ae64eb80ecaedf46f6a573.1920x1080.jpg?t=1719555296" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/ss_18979ca60376090aa14e22e8e4ecbff0ed997a21.1920x1080.jpg?t=1719555296" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/ss_891c1dcba1db3badb5b26db81716ed664f7ebb86.1920x1080.jpg?t=1719555296" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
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
        </div>
      </div>
      
      <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
      </div>   
      </div>
              
  );
};

export default Party