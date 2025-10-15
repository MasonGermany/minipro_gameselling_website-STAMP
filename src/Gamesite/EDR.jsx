import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Fo4 from "../component/pic/Fo4.jpg";
import Bd3 from "../component/pic/Bd3.jpg";
import Wt3 from "../component/pic/Wt3.jpg";
import Mb2 from "../component/pic/Mb2.jpg";
import EldrenRing from '../component/Poster/EldrenRing.jpg';
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const EDR = () => {const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,790'); // เก็บราคา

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
        <img src={EldrenRing} className="w-[420px] h-auto object-cover rounded-lg" />

        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold">ELDEN RING</h1>

          {/* Dropdown เมนูที่อยู่ข้างล่างของชื่อเกม */}
          <div className="flex flex-col mt-4">
            <div className="navbar bg-base-300 rounded-box">

              {/* จัดวาง Dropdown เมนูและปุ่มเพิ่มเติม */}
              <div className="flex items-center   w-[824px]">

                {/* Dropdown เมนู */}
                <div className="dropdown w-[300px]">
                  <div tabIndex={0} role="button" className="btn btn-ghost rounded-btn text-2xl pl-1">Select Edition</div>

                  {/* รายการใน Dropdown */}
                  <ul
                    tabIndex={0}
                    className="menu dropdown-content bg-base-100 rounded-box z-[1] shadow text-xl">
                    <li>
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,790')}>Standard Edition - ฿ 1,790</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Shadow of the Erdtree Edition', '฿ 2,390')}> Shadow of the Erdtree Edition - ฿ 2,390</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Shadow of the Erdtree Deluxe Edition', '฿ 2,990')}> Shadow of the Erdtree Deluxe Edition - ฿ 2,990</a>
                    </li>




                  </ul>
                </div>

                {/* แสดงราคา */}
                {selectedEdition && (
                  <div className="w-[500px]">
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



            เกมที่ผสมผสานระหว่างดาร์กแฟนตาซีกับแอ็คชัน RPG ซึ่งมาพร้อมกับแผนที่อันกว้างใหญ่และดันเจี้ยนแสนซับซ้อน พบกับเหล่าตัวละครที่มาพร้อมกับเจตนาซ่อนเร้นและเรื่องราวลึกลับ ให้ผู้เล่นได้เพลิดเพลินไปกับการวางแผนกลยุทธ์เพื่อไขปริศนาความลับดินแดนต้องสาปนี้</a>

          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_943bf6fe62352757d9070c1d33e50b92fe8539f1.1920x1080.jpg?t=1721682743" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_dcdac9e4b26ac0ee5248bfd2967d764fd00cdb42.1920x1080.jpg?t=1721682743" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.1920x1080.jpg?t=1721682743" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_e0316c76f8197405c1312d072b84331dd735d60b.1920x1080.jpg?t=1721682743" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_ef61b771ee6b269b1f0cb484233e07a0bfb5f81b.1920x1080.jpg?t=1721682743" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_b1b91299d7e4b94201ac840aa64de54d9f5cb7f3.1920x1080.jpg?t=1721682743" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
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
              <img src={Bd3} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Baldur's gate 3</h2>
              <p>4 คนผจญภัย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,799 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BD3"> <button className="btn btn-primary">Buy Now</button></Link>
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
                <h1>฿ 1,099 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/With3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Mb2} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Mount & Blade 2 bannerlord</h2>
              <p>Rise of kingdom เวอร์ชั่นงบเยอะ</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Mbbl2">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,499 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Mbbl2"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default EDR