import React from 'react'
import { FaCreativeCommonsSa } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { IoIosSearch } from "react-icons/io";
import { MdLightMode } from 'react-icons/md';
import { RiSortAlphabetAsc, RiStarLine } from 'react-icons/ri';
import { TiTree } from 'react-icons/ti';

const Navbar = () => {
  return (
    <>
    <div className="flex gap-96  mt-2 border-2 p-2">
            <div className="flex">
              <IoIosSearch className="ml-8 size-6 mt-1  text-slate-500" />
              <p className="mx-3   font-bold text-slate-300">search K</p>
            </div>

            <div className="flex ml-72">
              <div>
                <RiSortAlphabetAsc className="size-6 mr-2 mt-1.5 text-slate-500" />
              </div>
              <div>
                <MdLightMode className="size-6 mr-2  mt-1.5  text-slate-500" />
              </div>
              <div>
                <RiStarLine className="size-6 mr-2  mt-1.5  text-slate-500" />
              </div>
              <div>
                <TiTree className="size-6 mr-2  mt-1.5  text-slate-500" />
              </div>
              <div>
                <img
                  src="https://demos.themeselection.com/marketplace/materio-mui-nextjs-admin-template/demo-1/images/avatars/1.png"
                  alt=""
                  className=" w-8 mt-1 mr-2 border-2 rounded-full  text-slate-500"
                />
              </div>
            </div>
          </div>
    </>
  )
}

export default Navbar