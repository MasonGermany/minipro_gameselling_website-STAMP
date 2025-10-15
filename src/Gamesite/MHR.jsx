import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Bd3 from "../component/pic/Bd3.jpg";
import Wt3 from "../component/pic/Wt3.jpg";
import Fo4 from "../component/pic/Fo4.jpg";
import Mb2 from "../component/pic/Mb2.jpg";
import Mf from "../component/pic/Mf.jpg";
import Cp from "../component/pic/Cp.jpg";
import MONHUNTRISE from '../component/Poster/MONHUNTRISE.jpg';
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
};

const MHR = () => {
  const [selectedEdition, setSelectedEdition] = useState('Standard Edition'); // เก็บ Edition ที่เลือก
  const [price, setPrice] = useState('฿ 1,289'); // เก็บราคา
  const [Disprice, setDisprice] = useState('฿ 322');

  // ฟังก์ชันจัดการการเปลี่ยนแปลงของ Dropdown
  const handleEditionChange = (edition, editionPrice, editiondisprice) => {
    setSelectedEdition(edition);
    setPrice(editionPrice);
    setDisprice(editiondisprice)
  };
  return (
    // Container หลักที่ทำให้เนื้อหากลางหน้าจอและมีการเพิ่มระยะห่างจากขอบบน
    <div className="w-full flex flex-col items-center pt-10 text-white">

      {/* Container ที่เป็น flex เพื่อจัดวางรูปภาพและเนื้อหาในแนวนอน */}
      <div className="flex w-full max-w-[1280px] mx-auto mb-10">


        <img src={MONHUNTRISE} className="w-[420px] h-auto object-cover rounded-lg" alt="Street fighter 6" />

        {/* Container ของเนื้อหาที่อยู่ข้างขวาของรูปภาพ */}
        <div className="ml-5">
          {/* ชื่อเกม */}
          <h1 className="text-4xl font-bold">MONSTER HUNTER RISE</h1>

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
                      <a onClick={() => handleEditionChange('Standard Edition', '฿ 1,289', '฿ 322')}> Standard Edition -<s> ฿ 1,289</s>฿ 322</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Standard Edition + Sunbreak', '฿ 1,979', '฿ 494')}> Standard Edition + Sunbreak -<s> ฿ 1,979</s>฿ 494</a>
                    </li>
                    <li>
                      <a onClick={() => handleEditionChange('Standard Edition + Sunbreak Deluxe', '฿ 2,319', '฿ 579')}> Standard Edition + Sunbreak Deluxe -<s> ฿ 2,319</s>฿ 579</a>
                    </li>

                  </ul>
                </div>

                {/* แสดงราคา */}
                {selectedEdition && (
                  <div className="w-[500px]">
                    <p className="text-2xl text-end">{selectedEdition} <s>{price}</s> {Disprice}</p>
                  </div>
                )}
              </div>
            </div>

            {/* ปุ่มสั่งซื้อ */}
            <a className="btn btn-ghost rounded-btn text-2xl mt-5 bg-green-700">สั่งซื้อเลย</a>
            <div className="card-actions justify-center mt-7">

              <div className="badge badge-outline  px-5 py-5 text-2xl flex items-center justify-center text-center"><Link to="/Rpg">สวมบทบาท</Link></div>
            </div>
            <a className='text-2xl mt-6'>



              ก้าวไปสู่ความท้าทายและเข้าร่วมการตามล่า! ใน Monster Hunter Rise ภาคล่าสุดของซีรีส์ Monster Hunter ที่ได้รับรางวัลและมียอดขายสูงสุด คุณจะกลายเป็นนักล่า สำรวจแผนที่ใหม่ล่าสุด และใช้อาวุธหลากหลายเพื่อกำจัดสัตว์ประหลาดที่น่ากลัวโดยเป็นส่วนหนึ่งของเกมใหม่ทั้งหมด โครงเรื่อง</a>

          </div>
        </div>
      </div>

      {/* แสดง Slider ให้อยู่ตรงกลาง */}
      <div className="flex justify-center mb-10 shadow-2xl">
        <Slider {...settings} className="w-[1280px] h-[720px]">
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/ss_f8249da14987e3c2d10fd4024736f28774c713da.1920x1080.jpg?t=1715075183" className="w-full h-full object-cover rounded-lg" alt="Banner 1" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/ss_25686086b61ca88a859bc20d588682be92ab4d63.1920x1080.jpg?t=1715075183" className="w-full h-full object-cover rounded-lg" alt="Banner 2" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/ss_d8d96313f1049c800d37a3fc521f06f926fca3ac.1920x1080.jpg?t=1715075183" className="w-full h-full object-cover rounded-lg" alt="Banner 3" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/ss_961c552a99c5c64689bebf0e272b13c80947f644.1920x1080.jpg?t=1715075183" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/ss_3f1a758231a78ab3cdd76c2f8f04d5bbec45faeb.1920x1080.jpg?t=1715075183" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
          <div className="w-[1280px] h-[720px] relative">
            <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/ss_5a601d6ecee22fcd0cb6142aec5ff7de1e1de091.1920x1080.jpg?t=1715075183" className="w-full h-full object-cover rounded-lg" alt="Banner 4" />
          </div>
        </Slider>
      </div>
      <div className="divider text-3xl mb-5">เกมที่คุณอาจสนใจ</div>
      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[1280px]">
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
                <h1>฿ 660 </h1>
              </div>
              <div className="card-actions justify-end">
                <Link to="/Fall4"> <button className="btn btn-primary">Buy Now</button></Link>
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

export default MHR