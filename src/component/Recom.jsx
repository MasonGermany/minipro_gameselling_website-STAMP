import React from 'react'
import { Link } from 'react-router-dom';
import St6 from '../component/pic/St6.jpg'
import Gtav from '../component/pic/Gtav.jpg'
import Rdr from '../component/pic/Rdr.jpg'
import Bd3 from '../component/pic/Bd3.jpg'
import Wt3 from '../component/pic/Wt3.jpg'
import Fo4 from '../component/pic/Fo4.jpg'
import Mb2 from '../component/pic/Mb2.jpg'
import Gt from '../component/pic/Gt.jpg'
import Mf from '../component/pic/Mf.jpg'
import Me from '../component/pic/Me.jpg'
import Kd from '../component/pic/Kd.jpg'
import Cp from '../component/pic/Cp.jpg'
import Er from '../component/pic/Er.jpg'
import Gs from '../component/pic/Gs.jpg'
import Foot from './Foot'
import Nav from './Nav'
const Recom = () => {
  return (
    <div>
      
      <div className="divider mt-10 text-3xl">แนะนำสำหรับคุณเนื่องจากคุณได้เล่น  <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>   <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div></div>
      <div className='flex justify-center items-center mt-10'>
        <div className='flex space-x-4 w-[1280px]'>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={St6}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Street fighter 6</h2>
              <p>เตะๆต่อย สอยหน้าและตะโกนว่าฮาโดวเคน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Fighting_game">ต่อสู้</Link></div>
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,929 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/ST6"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Gtav}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Grand Theft Auto V</h2>
              <p>เกรียน เทพ อัตโนมัติ</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link></div>
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 347 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/GTAV"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Rdr}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title"> Red Dead Redemption 2</h2>
              <p>คุณเป็นคนดีนะ อาเธอร์ มอร์แกน</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link></div>
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,599 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/RDR2"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Bd3}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Baldur's gate 3</h2>
              <p>4 คนผจญภัย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,799 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/BD3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          </div>
          </div>
          <div className='flex justify-center items-center mt-10 mb-10'>
        <div className='flex space-x-4 w-[925px]'>
        <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Kd}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Kingdom Come: Deliverance</h2>
              <p>Henry ผจญภัย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
                <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 711 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/KDD"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Cp}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">cyberpunk 2077</h2>
              <p>อรุณสวัสดิ์ Nightcity</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
                <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,799 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/CP2077"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Er}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">ELDEN RING</h2>
              <p>จงลุกขึ้นผู้มัวหมองเอ๋ยย</p>
              <div className="card-actions justify-start">
                <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,799 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/EDR"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          </div>
          </div>
  
    </div>
  )
}

export default Recom
