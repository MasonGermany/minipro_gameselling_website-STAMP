import React from 'react';
import { useNavigate } from 'react-router-dom';
import Random from '../component/pic/Random.jpg';

const CardSlider = () => {
  // เส้นทางที่จะสุ่ม
  const paths = [
  "/SLEEP",
"/PHAS",
"/DBDD",
"/GHOSTW",
"/PJZ",
"/SOF",
"/RAFT",
"/PW",
"/CK",
"/SCUM",
"/DAY7",
"/Ghost",
"/WFNC",
"/DOOME",
"/RB6S",
"/CODW3",
"/BF2042",
"/BFI",
"/St6",
"/BD3",
"/With3",
"/Tek8",
"/Hell2",
"/Fall4",
"/Mbbl2",
"/SQU",
"/MotK1",
"/Party",
"/JoJo",
"/WWE24",
"/Injus",
"/GTAV",
"/RDR2",
"/GOTS",
"/MFD",
"/Metro",
"/KDD",
"/CP2077",
"/EDR",
"/GS",
"/CALIS",
"/Dead",
"/VHTGW",
"/MHR",
"/DIV",
"/EAFC24",
"/FM2024",
"/NBA2024",
"/Golff",
"/BFV",
  ];

  const navigate = useNavigate(); // ใช้ useNavigate

  // ฟังก์ชันสุ่มเส้นทาง
  const getRandomPath = () => {
    const randomIndex = Math.floor(Math.random() * paths.length);
    navigate(paths[randomIndex]); // นำทางไปยังเส้นทางที่สุ่ม
  };

  return (
    <div className='w-full flex justify-center mt-0'>
      <div className='w-[1280px] h-[480px] flex items-center'>
        <div className="w-full card lg:card-side bg-slate-700 shadow-xl flex flex-row">
          <figure className="flex-shrink-0 w-[360px] h-full">
            <img
              src={Random}
              alt="Album"
              className="w-full h-full object-cover"
            />
          </figure>
          <div className="card-body flex flex-col justify-center p-6 flex-grow">
            <h1 className="card-title text-xl font-bold">คิดไม่ออกลองสุ่มดู</h1>
            <p className="mt-2">เงินเหลือใช่ไหม แต่ไม่รู้ว่าจะซื้อเกมอะไรดี อยากหาเกมดีๆซัก ลองสุ่มเกมดูเผื่อจะเจอเกมที่คุณอาจถูกใจ</p>
            <div className="card-actions mt-4">
              <button onClick={getRandomPath} className="btn btn-primary">ลองสุ่มเกมดู!!</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSlider;
