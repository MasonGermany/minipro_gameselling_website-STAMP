import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Fo4 from "../component/pic/Fo4.jpg";
import Wt3 from "../component/pic/Wt3.jpg";
import Kd from "../component/pic/Kd.jpg";
import Wf2 from "../component/pic/Wf2.jpg";
import CYBER77 from '../component/Poster/CYBER77.jpg'; 
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const CP2077 = () => { const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,799'); // เก็บราคา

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
      <img src={CYBER77} className="w-[420px] h-auto object-cover rounded-lg" />
      
      {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
      <div className="ml-5">
        {/* ชื่อเกม */}
        <h1 className="text-4xl font-bold">Cyberpunk 2077</h1>
        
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
                    <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,799')}>Standard Edition - ฿ 1,799</a>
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
          <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center "><Link to="/Rpg">สวมบทบาท</Link></div>
              
              <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
           </div>
          <a className='text-2xl mt-6'>
          

          
          Cyberpunk 2077 เป็นเกมสวมบทบาทแนวแอคชั่นผจญภัยแบบโลกเปิดที่ดำเนินเรื่องในอนาคตอันมืดมนของไนท์ซิตี้ มหานครที่คลั่งในอำนาจ ความหรูหรา และการปรับแต่งร่างกายอย่างไม่หยุดหย่อน</a>
       
        </div>
      </div>
    </div>

    {/* แสดง Slider ให้อยู่ตรงกลาง */}
    <div className="flex justify-center mb-10 shadow-2xl">
      <Slider {...settings} className="w-[1280px] h-[720px]">
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_7924f64b6e5d586a80418c9896a1c92881a7905b.1920x1080.jpg?t=1721647847" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_4eb068b1cf52c91b57157b84bed18a186ed7714b.1920x1080.jpg?t=1721647847" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_b529b0abc43f55fc23fe8058eddb6e37c9629a6a.1920x1080.jpg?t=1721647847" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_8640d9db74f7cad714f6ecfb0e1aceaa3f887e58.1920x1080.jpg?t=1721647847" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_9284d1c5b248726760233a933dbb83757d7d5d95.1920x1080.jpg?t=1721647847" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
        </div>
        <div className="w-[1280px] h-[720px] relative">
          <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_4bda6f67580d94832ed2d5814e41ebe018ba1d9e.1920x1080.jpg?t=1721647847" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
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
              <img src={Wt3} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">The witcher 3</h2>
              <p>ตามหาลูกเควสรองเล่นไพ่เควสหลัก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,099</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/With3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Kd} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Kingdom Come: Deliverance</h2>
              <p>Henry ผจญภัย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 711 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/KDD"> <button className="btn btn-primary">Buy Now</button></Link>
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
      </div>
    </div>
    
    <div className="card-actions justify-end mb-10"><Link to="/"> <button className="btn btn-primary">กลับหน้าหลัก</button></Link>
    </div>   
    </div>
            
);
};


export default CP2077