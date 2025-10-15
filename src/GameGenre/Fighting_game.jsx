import React from "react";
import { Link } from "react-router-dom";


import Tk8 from "../component/pic/Tk8.jpg";
import St6 from "../component/pic/St6.jpg";
import Mk1 from "../component/pic/Mk1.jpg";
import Jojo from "../component/pic/Jojo.jpg";
import In2 from "../component/pic/In2.jpg";
import Pa from "../component/pic/Pa.jpg";

import Ww from "../component/pic/Ww.jpg";


const Fighting_game = () => {
  return (
    <div>
      <div className="divider mt-10 text-3xl">กดมั่วๆเดี่ยวคอมโบก็มาเอง</div>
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
              <img src={Pa} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Party animals</h2>
              <p>เเมว หมา หมู มาสู้กัน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Fighting_game">ต่อสู้</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 439</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Party"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[924px]">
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
                <h1>฿ 1,499</h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/WWE24"> <button className="btn btn-primary">Buy Now</button></Link>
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
    </div>
  );
};

export default Fighting_game;
