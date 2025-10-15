import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Nav = () => {
  // ใช้ state เพื่อจัดการสถานะการเปิด/ปิด dropdown บนมือถือและหมวดหมู่เกม
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);

  // ใช้ useRef เพื่ออ้างอิงถึง dropdown บนมือถือและหมวดหมู่เกม
  const mobileDropdownRef = useRef(null);
  const categoriesDropdownRef = useRef(null);

  // useEffect ที่ใช้ฟังชัน handleClickOutside สำหรับปิด dropdown เมื่อคลิกนอก dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(event.target)
      ) {
        setIsMobileDropdownOpen(false); // ปิด dropdown บนมือถือ
      }

      if (
        categoriesDropdownRef.current &&
        !categoriesDropdownRef.current.contains(event.target)
      ) {
        setIsCategoriesDropdownOpen(false); // ปิด dropdown หมวดหมู่เกม
      }
    };

    // เพิ่ม event listener เพื่อฟังการคลิกนอก dropdown
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // ลบ event listener เมื่อ component ถูก unmount
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // ฟังก์ชันเปิด/ปิด dropdown บนมือถือ
  const toggleMobileDropdown = () => {
    setIsMobileDropdownOpen(!isMobileDropdownOpen);
  };

  // ฟังก์ชันเปิด/ปิด dropdown หมวดหมู่เกม
  const toggleCategoriesDropdown = () => {
    setIsCategoriesDropdownOpen(!isCategoriesDropdownOpen);
  };

  // ฟังก์ชันปิด dropdown ทั้งหมด
  const closeDropdowns = () => {
    setIsMobileDropdownOpen(false);
    setIsCategoriesDropdownOpen(false);
  };

  return (
    <div className="navbar bg-black h-22 text-fuchsia-50">
      <div className="flex items-center">
        {/* Dropdown สำหรับมือถือ */}
        <div className="dropdown lg:hidden" ref={mobileDropdownRef}>
          <button
            className="btn btn-ghost"
            onClick={toggleMobileDropdown} // เรียกฟังก์ชัน toggleMobileDropdown เมื่อคลิก
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </button>
          {isMobileDropdownOpen && ( // แสดง dropdown เมื่อ isMobileDropdownOpen เป็น true
            <ul className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-black rounded-box w-52">
              <li><Link to="/" onClick={closeDropdowns}>Home</Link></li>
              {/* เพิ่มลิงก์อื่นๆ */}
              <li>
                <button
                  className="w-full text-left"
                  onClick={toggleCategoriesDropdown} // เรียกฟังก์ชัน toggleCategoriesDropdown เมื่อคลิก
                >
                  หมวดหมู่เกม
                </button>
                {isCategoriesDropdownOpen && ( // แสดง dropdown หมวดหมู่เกมเมื่อ isCategoriesDropdownOpen เป็น true
                  <ul className="p-2 bg-black shadow-lg">
                    <li><Link to="/Fighting_game" onClick={closeDropdowns}>ต่อสู้</Link></li>
                    <li><Link to="/Openw" onClick={closeDropdowns}>ท่องโลกกว้าง</Link></li>
                    <li><Link to="/Storytelling" onClick={closeDropdowns}>เน้นการเล่าเรื่อง</Link></li>
                    <li><Link to="/Rpg" onClick={closeDropdowns}>สวมบทบาท</Link></li>
                    <li><Link to="/Sport" onClick={closeDropdowns}>กีฬา</Link></li>
                    <li><Link to="/Fps" onClick={closeDropdowns}>ยิงมุมมองบุคคลที่หนึ่ง</Link></li>
                    <li><Link to="/Tps" onClick={closeDropdowns}>ยิงมุมมองบุคคลที่สาม</Link></li>
                    <li><Link to="/Survivor" onClick={closeDropdowns}>เอาชีวิตรอด</Link></li>
                    <li><Link to="/Horror" onClick={closeDropdowns}>สยองขวัญ</Link></li>
                  </ul>
                )}
              </li>
            </ul>
          )}
        </div>
        {/* โลโก้/แบรนด์ */}
        <Link to="/" className="btn btn-ghost text-4xl" onClick={closeDropdowns}>STAMP</Link>
      </div>
      {/* เมนูเดสก์ท็อป */}
      <div className="flex-grow hidden lg:flex justify-end">
        <ul className="menu menu-horizontal px-1">
          <li className="relative" ref={categoriesDropdownRef}>
            <button
              className="text-xl flex items-center"
              onClick={toggleCategoriesDropdown} // เรียกฟังก์ชัน toggleCategoriesDropdown เมื่อคลิก
            >
              หมวดหมู่เกม
              <svg
                className="ml-1 h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.27a.75.75 0 01-.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
            {isCategoriesDropdownOpen && ( // แสดง dropdown หมวดหมู่เกมเมื่อ isCategoriesDropdownOpen เป็น true
              <ul className="absolute right-0 - mt-12 w-[163px] bg-black shadow-lg rounded-md z-50">
                <li><Link to="/Fighting_game" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700 ">ต่อสู้</Link></li>
                <li><Link to="/Openw" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">ท่องโลกกว้าง</Link></li>
                <li><Link to="/Storytelling" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">เน้นการเล่าเรื่อง</Link></li>
                <li><Link to="/Rpg" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">สวมบทบาท</Link></li>
                <li><Link to="/Sport" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">กีฬา</Link></li>
                <li><Link to="/Fps" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">ยิงมุมมองบุคคลที่หนึ่ง</Link></li>
                <li><Link to="/Tps" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">ยิงมุมมองบุคคลที่สาม</Link></li>
                <li><Link to="/Survivor" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">เอาชีวิตรอด</Link></li>
                <li><Link to="/Horror" onClick={closeDropdowns} className="block px-4 py-2 text-white hover:bg-gray-700">สยองขวัญ</Link></li>
              </ul>
            )}
          </li>
          <li className="text-xl"><Link to="/Promo" onClick={closeDropdowns}>โปรโมชั่น</Link></li>
          <li className="text-xl"><Link to="/Recom" onClick={closeDropdowns}>แนะนำสำหรับคุณ</Link></li>
          <li className="text-xl"><Link to="/About" onClick={closeDropdowns}>เกี่ยวกับเรา</Link></li>
        </ul>
      </div>
      {/* ปุ่มอื่นๆ เช่น View Cart */}
      <div className="flex-none gap-2 ml-auto">
        {/* เพิ่มปุ่มอื่นๆ ที่นี่ */}
      </div>
    </div>
  );
};

export default Nav;
