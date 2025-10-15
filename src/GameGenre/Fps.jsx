import React from "react";
import { Link } from "react-router-dom";
import Nav from "../component/Nav";
import Sq from "../component/pic/Sq.jpg";
import Me from "../component/pic/Me.jpg";
import Bfv from "../component/pic/Bfv.jpg";
import Bf1 from "../component/pic/Bf1.jpg";
import Bf2042 from "../component/pic/Bf2042.jpg";
import Cod from "../component/pic/Cod.jpg";
import Rb6 from "../component/pic/Rb6.jpg";
import De from "../component/pic/De.jpg";
import Wf2 from "../component/pic/Wf2.jpg";

import Foot from "../component/Foot";

const Fps = () => {
  return (
    <div>
      <div className="divider mt-10 text-3xl">ยิงๆวิ่งๆๆ</div>
      <div className="flex justify-center items-center mt-10">
        <div className="flex space-x-4 w-[1280px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Sq} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Squad</h2>
              <p>วิ่ง Simulator</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 899</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/SQU"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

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
        </div>
      </div>

      <div className="flex justify-center items-center mt-10">
        <div className="flex space-x-4 w-[1280px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Bf2042} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Battlefield™ 2042</h2>
              <p>รอแจกฟรีดีกว่า</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,599</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/BF2042"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Cod} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Call of Duty®: Modern Warfare® III</h2>
              <p>บราโวซิกโกอิ้งดาก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 2,322</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/CODW3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Rb6} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Tom Clancy's Rainbow Six Siege</h2>
              <p>เกมไม่มีประตู</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 569</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/RB6S"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={De} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">DOOM Eternal</h2>
              <p>ล้างบางซาตาน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 899</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/DOOME"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[308px]">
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
    </div>
  );
};
export default Fps;
