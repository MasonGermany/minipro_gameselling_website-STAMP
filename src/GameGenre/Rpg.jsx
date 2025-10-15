import React from "react";
import { Link } from "react-router-dom";
import Nav from "../component/Nav";
import Bd3 from "../component/pic/Bd3.jpg";
import Wt3 from "../component/pic/Wt3.jpg";
import Fo4 from "../component/pic/Fo4.jpg";
import Mb2 from "../component/pic/Mb2.jpg";
import Kd from "../component/pic/Kd.jpg";
import Cp from "../component/pic/Cp.jpg";
import Er from "../component/pic/Er.jpg";
import Mws from "../component/pic/Mws.jpg";
import Dv from "../component/pic/Dv.jpg";
import Foot from "../component/Foot";
const Rpg = () => {
  return (
    <div>
      <div className="divider mt-10 text-3xl">ผจญภัย ฟาร์มเวล และตีบอสส</div>
      <div className="flex justify-center items-center mt-10">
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

      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[1280px]">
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
              <img src={Cp} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">cyberpunk 2077</h2>
              <p>อรุณสวัสดิ์ Nightcity</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline">
                  <Link to="/Openw">ท่องโลกกว้าง</Link>
                </div>
                <div className="badge badge-outline">
                  <Link to="/Rpg">สวมบทบาท</Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                <h1>฿ 1,799 </h1>
              </div>
              <div className="card-actions justify-end">
              <Link to="/CP2077"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img src={Er} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">ELDEN RING</h2>
              <p>จงลุกขึ้นผู้มัวหมองเอ๋ยย</p>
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
              <Link to="/EDR"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
            <div className="relative">
              <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">
                -75%
              </span>
              <figure>
                <img src={Mws} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">MONSTER HUNTER RISE</h2>
                <p>ล่าแย้ภาคล่าสุด</p>
                <div className="card-actions justify-start">
                  <div className="badge badge-outline">
                    <Link to="/Rpg">สวมบทบาท</Link>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                  <h1>
                    <s>฿ 1,289 </s>&nbsp;฿ 322{" "}
                  </h1>
                </div>
                <div className="card-actions justify-end">
                <Link to="/MHR"> <button className="btn btn-primary">Buy Now</button></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-10 mb-10">
        <div className="flex space-x-4 w-[320px]">
          <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
            <div className="relative">
              <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">
                -40%
              </span>
              <figure>
                <img src={Dv} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">Diablo® IV</h2>
                <p>คนล่ามารร</p>
                <div className="card-actions justify-start">
                  <div className="badge badge-outline">
                    <Link to="/Rpg">สวมบทบาท</Link>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 m-6 text-xl text-cyan-50">
                  <h1>
                    <s>฿ 1,749 </s>฿ 1,047{" "}
                  </h1>
                </div>
                <div className="card-actions justify-end">
                <Link to="/DIV"> <button className="btn btn-primary">Buy Now</button></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rpg;
