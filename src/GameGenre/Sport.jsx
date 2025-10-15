import React from "react";
import { Link } from "react-router-dom";
import Nav from "../component/Nav";
import Ww from "../component/pic/Ww.jpg";
import Fc24 from "../component/pic/Fc24.jpg";
import Fm24 from "../component/pic/Fm24.jpg";
import Nba from "../component/pic/Nba.jpg";
import Gf from "../component/pic/Gf.jpg";

import Foot from "../component/Foot";

const Sport = () => {
  return (
    <div>
      <div className="divider mt-10 text-3xl">กีฬาๆเป็นยาวิเศษ</div>
      <div className="flex justify-center items-center mt-10">
        <div className="flex space-x-4 w-[1280px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Ww} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">WWE 2K24</h2>
              <p>Rk000000</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fighting_game">ต่อสู้</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,499 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/WWE24"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Fc24} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">EA SPORTS FC™ 24</h2>
              <p>เอ็มปัปเป้บวกแปด</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 549 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/EAFC24"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Fm24} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Football Manager 2024</h2>
              <p>สวมบทบาทเป็นโค้ชเท่ง</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,499 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/FM2024"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Nba} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">NBA 2K24</h2>
              <p>ยูอามายซันไชน์</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,490 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/NBA2024"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[310px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Gf} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Golf With Your Friends</h2>
              <p>18หลุมกับผองเพื่อน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Sport">กีฬา</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 720 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Golff"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Sport;
