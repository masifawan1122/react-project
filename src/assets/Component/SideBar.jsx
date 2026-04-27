import React from "react";
import { FaCreativeCommonsSa } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { IoIosSearch } from "react-icons/io";
import { MdLightMode } from "react-icons/md";
import { RiSortAlphabetAsc, RiStarLine } from "react-icons/ri";
import { RxBoxModel } from "react-icons/rx";
import { TiTree } from "react-icons/ti";

const SideBar = () => {
  return (
    <>
      <div>
        

        <div className=" bg-[#F4F5FA] ">
          

          <div className="flex justify-center ml-6 gap-6 mt-24">
            <div className="flex border-2 p-3 ml-1 bg-[#FFFFFF]">
              <div className="mt-3">
                <p className="font-medium">Ratings</p>
                <h1 className="mt-2 font-bold text-1xl">13K</h1>
                <h2 className="mt-2 font-normal">+15.6%</h2>
                <h4 className="mt-1 font-normal">year of 2026</h4>
              </div>
              <div>
                <img
                  src="https://demos.themeselection.com/marketplace/materio-mui-nextjs-admin-template/demo-1/images/illustrations/characters/9.png"
                  className="w-24 ml-3 size-36"
                />
              </div>
            </div>

            <div className="flex   border-2 p-3 bg-[#FFFFFF]">
              <div className="mt-3 mr-12">
                <p className="font-medium">Sessions</p>
                <h1 className="mt-2 font-bold text-1xl">24.5K</h1>
                <h2 className="mt-2 font-normal">-20%</h2>
                <h4 className="mt-1 font-normal">last week</h4>
              </div>
              <div>
                <img
                  src="https://demos.themeselection.com/marketplace/materio-mui-nextjs-admin-template/demo-1/images/illustrations/characters/10.png"
                  className=" size-36 w-20"
                />
              </div>
            </div>
            <div className="mt-2.5 mr-9 border-2 p-3 bg-[#FFFFFF]">
              <div>
                <p className="font-medium text-2xl">Transactions</p>
                <p className="mt-1 font-medium">
                  Total 48.5% Growth 😎 this month
                </p>
              </div>
              <div className="flex gap-16 mt-4">
                <div className="flex">
                  <FaCreativeCommonsSa className="mr-3 mt-2 w-10 h-10  border p-2  rounded-md bg-purple-500 text-white" />
                  <p>
                    <p className="font-normal"> Sales</p>
                    <p className="font-bold">245K</p>
                  </p>
                </div>
                <div className="flex">
                  <FiUsers className="mr-3 mt-2   w-10 h-10  border p-2  rounded-md bg-green-500 text-white" />
                  <p>
                    <p className="font-normal"> Users </p>
                    <p className="font-bold"> 12.5K</p>
                  </p>
                </div>
                <div className="flex">
                  <RxBoxModel className="mr-3 mt-2  w-10 h-10  border p-2  rounded-md bg-yellow-500 text-white" />
                  <p>
                     <p className="font-normal">Product</p>
                    <p className="font-bold"> 1.54K</p>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideBar;