import React from "react";
import { Link } from 'react-router-dom'
import Ceo from "../component/pic/Ceo.jpg";
import Founder from "../component/pic/Founder.jpg";
import Des from "../component/pic/Des.jpg";
import Edi from "../component/pic/Edi.jpg";
import Code from "../component/pic/Code.jpg";
import Ux from "../component/pic/Ux.jpg";
import Chat from "../component/pic/Chat.jpg";
import Stamp from "../component/pic/Stamp.png";
import Foot from "./Foot";
import Nav from "./Nav";
const About = () => {
  return (
    <div className="">
      <div className="divider mt-10 text-4xl ">เกี่ยวกับพวกเรา</div>
      <div className="card card-side bg-teal-800 w-[1100px] justify-center mx-auto mt-10">
  <div className="flex space-x-4">
    <figure>
      <img
        src={Stamp}
        className="w-48 h-48"
      />
    </figure>
    <div className="card-body">
      <div className="text-center mt-10 mb-10">
        <h1 className="text-3xl text-pretty mb-2 text-white">
          Selling game since Your father was born
        </h1>
        <h2 className="text-xl mb-2 text-white">
          เว็บไซต์นี้จัดทำโดย บริษัท เนียมนาค อินดัสตรี จำกัด มหาชน
        </h2>
        <h2 className="text-xl mb-2 text-white">CEO : ท่านบุรณ์พิภพ เนียมนาค</h2>
        <h2 className="text-xl mb-2 text-white">Founder : นายบุรณ์พิภพ เนียมนาค</h2>
        <h2 className="text-xl mb-2 text-white">Designer : นางสาวบุรณ์พิภพ เนียมนาค</h2>
        <h2 className="text-xl mb-2 text-white">Editor : นายบุรณ์พิภพ เนียมนาค</h2>
        <h2 className="text-xl mb-2 text-white">
          CodeCoper : นายบุรณ์พิภพ เนียมนาค
        </h2>
        <h2 className="text-xl mb-2 text-white">Ux-Ui Designer : นายบุรณ์พิภพ เนียมนาค</h2>
        <h2 className="text-xl mb-2 text-white">ที่ปรึกษาเว็บไซต์ : Chat GPT</h2>
      </div>
    </div>
  </div>
  <figure>
      <img
        src={Stamp}
        className="w-48 h-48"
      />
    </figure>
</div>


      <div className='flex justify-center items-center mt-10 '>
        <div className='flex space-x-4 w-[310px]'>
          
          <div className="card card-compact bg-orange-600 w-full shadow-xl text-white">
          <div className="card-body">
              <h2 className="card-title">Founder</h2>
              <p>ท่านบุรณ์พิภพ เนียมนาค</p>
            </div>
     
            <figure>
              
              <img
                src={Ceo}
                 />
            </figure>
         
          </div>
          </div>
          </div>

          <div className='flex justify-center items-center mt-10'>
        <div className='flex space-x-4 w-[616px]'>
          
          <div className="card card-compact bg-green-600 w-full shadow-xl text-white">
          <div className="card-body">
              <h2 className="card-title">CEO</h2>
              <p>นายบุรณ์พิภพ เนียมนาค</p>
            </div>
     
            <figure>
              
              <img
                src={Founder}
                 />
            </figure>
         
          </div>
          <div className="card card-compact  w-full shadow-xl  bg-green-600 text-white">
          <div className="card-body">
              <h2 className="card-title">Designer</h2>
              <p>นางสาวบุรณ์พิภพ เนียมนาค</p>
            </div>
     
            <figure>
              
              <img
                src={Des}
                 />
            </figure>
         
          </div>
          </div>
          </div>

          <div className='flex justify-center items-center mt-10'>
        <div className='flex space-x-4 w-[925px]'>
          
          <div className="card card-compact bg-indigo-900 text-white w-full shadow-xl">
          <div className="card-body">
              <h2 className="card-title">Editor</h2>
              <p>นายบุรณ์พิภพ เนียมนาค</p>
            </div>
     
            <figure>
              
              <img
                src={Edi}
                 />
            </figure>
         
          </div>
          <div className="card card-compact bg-indigo-900 text-white w-full shadow-xl">
          <div className="card-body">
              <h2 className="card-title">CodeCoper </h2>
              <p>นายบุรณ์พิภพ เนียมนาค</p>
            </div>
     
            <figure>
              
              <img
                src={Code}
                 />
            </figure>
         
          </div>
          <div className="card card-compact bg-indigo-900 text-white w-full shadow-xl">
          <div className="card-body">
              <h2 className="card-title">Ux-Ui Designer</h2>
              <p>นายบุรณ์พิภพ เนียมนาค</p>
            </div>
     
            <figure>
              
              <img
                src={Ux}
                 />
            </figure>
         
          </div>
          </div>
          </div>
          <div className='flex justify-center items-center mt-10 mb-10'>
        <div className='flex space-x-4 w-[310px]'>
          
          <div className="card card-compact bg-rose-700 text-white w-full shadow-xl">
          <div className="card-body">
              <h2 className="card-title">ที่ปรึกษาเว็บไซต์</h2>
              <p>นายแชท จีพีที</p>
            </div>
     
            <figure>
              
              <img
                src={Chat}
                 />
            </figure>
         
          </div>
          </div>
          </div>

    </div>
  );
};

export default About;
