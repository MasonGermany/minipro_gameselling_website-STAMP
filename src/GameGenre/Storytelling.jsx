import React from "react";
import { Link } from "react-router-dom";
import Nav from "../component/Nav";
import Tk8 from "../component/pic/Tk8.jpg";
import Gt from "../component/pic/Gt.jpg";
import Mf from "../component/pic/Mf.jpg";
import Me from "../component/pic/Me.jpg";
import Tcp from "../component/pic/Tcp.jpg";
import Ds from "../component/pic/Ds.jpg";
import Vh from "../component/pic/Vh.jpg";
import Foot from "../component/Foot";

const Storytelling = () => {
  return (
    <div>
      <div className="divider mt-10 text-3xl">เล่าปี่เล่าใหม่</div>
      <div className="flex justify-center items-center mt-10">
        <div className="flex space-x-4 w-[1280px]">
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
                <h1>฿ 1,990 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Tek8"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Gt} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Ghost of Tsushima</h2>
              <p>เกียรติยศและศักดิ์ศรี</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,699 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/GHOST"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Mf} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Mafia: Definitive Edition</h2>
              <p>มาเฟียซิตี้ดาวโหลดฟอฟรี</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 969 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/MFD"> <button className="btn btn-primary">Buy Now</button></Link>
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
                <h1>฿ 712 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Metro"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[924px]">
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
                <h1>฿ 1,100 </h1>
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
                <h1>฿ 1,599 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/Dead"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
            <div className="relative">
              <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">
                -75%
              </span>
              <figure>
                <img src={Vh} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">Valiant Hearts: The Great War</h2>
                <p>สงครามทำให้คนเป็นบ้า</p>
                <div className="card-actions justify-start">
                  <div className="badge badge-outline">
                    <Link to="/Storytelling">เน้นการเล่าเรื่อง</Link>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                  <h1>
                    <s>฿ 400 </s>&nbsp;฿ 100{" "}
                  </h1>
                </div>
                <div className="card-actions justify-end">
                <Link to="/VHTGW"> <button className="btn btn-primary">Buy Now</button></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storytelling;
