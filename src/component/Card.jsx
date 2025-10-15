import React from 'react';
import { Link } from 'react-router-dom'
import St6 from '../component/pic/St6.jpg'
import Bd3 from '../component/pic/Bd3.jpg'
import Wt3 from '../component/pic/Wt3.jpg'
import Tk8 from '../component/pic/Tk8.jpg'
import Hd2 from '../component/pic/Hd2.jpg'
import Fo4 from '../component/pic/Fo4.jpg'
import Mb2 from '../component/pic/Mb2.jpg'
import Sq from '../component/pic/Sq.jpg'



const Card = () => {
  return (
    <>
      <div className="divider mt-10 text-3xl">เกมเด็ดเกมดัง</div>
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
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Wt3}
                 />
            </figure>
            <div className="card-body">
              <h2 className="card-title">The witcher 3</h2>
              <p>ตามหาลูกเควสรองเล่นไพ่เควสหลัก</p>
              <div className="card-actions justify-start">
                  <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                  <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
             </div>
             <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,099 </h1></div>
              <div className="card-actions justify-end">
              <Link to="/With3"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Tk8}
               />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Tekken 8</h2>
              <p>ทรพี Figthing</p>
              <div className="card-actions justify-start">
                  <div className="badge badge-outline"><Link to="/Fighting_game">ต่อสู้</Link></div>
                  <div className="badge badge-outline"><Link to="/Storytelling">เน้นการเล่าเรื่อง</Link></div>
             </div>
             <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,990</h1></div>
              <div className="card-actions justify-end">
              <Link to="/Tek8"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='flex justify-center items-center mt-10'>
        <div className='flex space-x-4 w-[1280px]'>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Hd2}
                 />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Helldriver 2</h2>
              <p>ประชาธิปไตยต้องมาก่อน</p>
              <div className="card-actions justify-start">
                  <div className="badge badge-outline"><Link to="/Tps">ยิงมุมมองบุคคลที่สาม</Link></div>
                
             </div>
             <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,290</h1></div>
              <div className="card-actions justify-end">
              <Link to="/Hell2"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Fo4}
                 />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Fallout 4</h2>
              <p>หลับไป 200 ปี ตื่นมาอีกทีโลกไม่เหมือนเดิม</p>
              <div className="card-actions justify-start">
                  <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                  <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
             </div>
             <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 660</h1></div>
              <div className="card-actions justify-end">
              <Link to="/Fall4"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Mb2}
                 />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Mount & Blade 2 bannerlord</h2>
              <p>Rise of kingdom เวอร์ชั่นงบเยอะ</p>
              <div className="card-actions justify-start">
                  <div className="badge badge-outline"><Link to="/Rpg">สวมบทบาท</Link></div>
                  <div className="badge badge-outline"><Link to="/Openw">ท่องโลกกว้าง</Link></div>
             </div>
             <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 1,499</h1></div>
              <div className="card-actions justify-end">
              <Link to="/Mbbl2"> <button className="btn btn-primary">Buy Now</button></Link>
              </div>
            </div>
          </div>
          <div className="card card-compact bg-base-100 w-full shadow-xl">
            <figure>
              <img
                src={Sq}
                 />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Squad</h2>
              <p>วิ่ง Simulator</p>
              <div className="card-actions justify-start">
                  <div className="badge badge-outline"><Link to="/Fps">ยิงมุมมองบุคคลที่หนึ่ง</Link></div>
                 
             </div>
             <div className='absolute bottom-0 left-0 m-6 text-xl text-cyan-50'><h1>฿ 899</h1></div>
              <div className="card-actions justify-end">
              <Link to="/SQU"> <button className="btn btn-primary">Buy Now</button></Link>
                
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="divider mt-20 text-3xl">ซื้ออะไรดี</div>
    </>
  );
}

export default Card;
