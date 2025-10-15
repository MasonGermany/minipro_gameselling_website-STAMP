import React from 'react'
import Mws from '../component/pic/Mws.jpg'
import Gs from '../component/pic/Gs.jpg'
import Vh from '../component/pic/Vh.jpg'
import Dv from '../component/pic/Dv.jpg'
import Sd from '../component/pic/Sd.jpg'
import Nav from './Nav'
import { Link } from 'react-router-dom'
import Foot from './Foot'

const Promo = () => {
  return (
    <div>
     
      <div className="divider mt-10 text-3xl">โปรเด็ดลดราคา</div>
      <div className='flex justify-center items-center mt-10'>
        <div className='flex space-x-4 w-[1280px]'>
        <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">

          <div className="relative">
          <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">-75%</span>
            <figure>
              <img
                src={Mws}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">MONSTER HUNTER RISE</h2>
              <p>ล่าแย้ภาคล่าสุด</p>
              <div className="card-actions justify-start">
              <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1><s>฿ 1,289 </s>&nbsp;฿ 322 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/MHR"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
          <div className="relative">
          <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">-80%</span>
            <figure>
              <img
                src={Gs}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Goat Simulator</h2>
              <p>แพะแบะๆ</p>
              <div className="card-actions justify-start">
              <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
                
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1><s>฿ 220 </s>&nbsp;฿ 44 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/GS"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
          <div className="relative">
          <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">-75%</span>
            <figure>
              <img
                src={Vh}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Valiant Hearts: The Great War</h2>
              <p>สงครามทำให้คนเป็นบ้า</p>
              <div className="card-actions justify-start">
              <div className="badge badge-outline"><Link to="/Storytelling">เน้นการเล่าเรื่อง</Link></div>
                
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1><s>฿ 400 </s>&nbsp;฿ 100 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/VHTGW"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
              </div>
            </div>
          </div>

          <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">
          <div className="relative">
          <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">-40%</span>
            <figure>
              <img
                src={Dv}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Diablo® IV</h2>
              <p>คนล่ามารร</p>
              <div className="card-actions justify-start">
              <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1><s>฿ 1,749 </s>&nbsp;฿ 1,047 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/DIV"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
              </div>
            </div>
          </div>

          
          
          </div>
          </div>
      <div className='flex justify-center items-center mt-10 mb-10'>
        <div className='flex space-x-4 w-[310px]'>
        <div className="card card-compact bg-base-100 w-full shadow-xl overflow-hidden">

          <div className="relative">
          <span className="indicator-item badge badge-primary absolute top-2 left-2 bg-green-500 p-4">-85%</span>
            <figure>
              <img
                src={Sd}
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Sleeping Dogs</h2>
              <p>หมาหลับ</p>
              <div className="card-actions justify-start">
              <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
                
              </div>
              <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1><s>฿ 559 </s>&nbsp;฿ 83 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/SLEEP"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
              </div>
            </div>
          </div>
          </div>
          </div>
         
    </div>
  )
}

export default Promo
