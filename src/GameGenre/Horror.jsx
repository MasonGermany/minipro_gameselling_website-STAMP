import React from "react";
import { Link } from "react-router-dom";
import Sf from "../component/pic/Sf.jpg";
import Day7 from "../component/pic/Day7.jpg";
import Gw from "../component/pic/Gw.jpg";
import Dbd from "../component/pic/Dbd.jpg";
import Pz from "../component/pic/Pz.jpg";
import Cw from "../component/pic/Cw.jpg";
import Lc from "../component/pic/Lc.jpg";
import Ph from "../component/pic/Ph.jpg";
import Tcp from "../component/pic/Tcp.jpg";
import Ds from "../component/pic/Ds.jpg";
import Nav from "../component/Nav";
import Foot from "../component/Foot";
const Horror = () => {
  return (
    <div>
      <div className="divider mt-10 text-3xl">ผีหลอกวิญญาณหลอน</div>
      <div className="flex justify-center items-center mt-10">
        <div className="flex space-x-4 w-[1280px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Day7} />
            </figure>

            <div className="card-body">
              <h2 className="card-title">7 Days to Die</h2>
              <p>7 วันอันตราย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Co_op">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 809</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/DAY7"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Sf} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Sons Of The Forest</h2>
              <p>ป่าสยองของคนฮอตตก</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>

                <div className="badge badge-outline">
                  <Link to="/Horror">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 590</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/SOF"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Gw} />
            </figure>
            <div className="card-body">
              <h2 className="card-title"> Ghost Watchers</h2>
              <p>ล่าท้าผี</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Co_op">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 843</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/GHOSTW"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Dbd} />
            </figure>
            <div className="card-body">
              <h2 className="card-title"> Dead by Daylight</h2>
              <p>คน 4 ผี 1</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Horror">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 843</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/DBDD"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[1280px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Pz} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Project zomboid</h2>
              <p>ซอมบี้เต็มไปหมดดด</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Survivor">เอาชึวิตรอด</Link>
                </div>

                <div className="badge badge-outline">
                  <Link to="/Horror">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 400</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/PJZ"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Tcp} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">The Callisto Protocol</h2>
              <p>เกมจากอดีตผู้สร้าง Dead space</p>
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
                <h1>฿ 1,100</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/CALIS"> <button className="btn btn-primary">Buy Now</button></Link>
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
                <h1>฿ 1,599</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Dead"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ph} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Phasmophobia</h2>
              <p>หมอปลา Game</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Co_op">สยองขวัญ</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 229</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/PHAS"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[620px]">
          
        </div>
      </div>
    </div>
  );
};

export default Horror;
