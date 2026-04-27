import React from "react";
import { DiAngularSimple } from "react-icons/di";
import { FaRegCircleDot } from "react-icons/fa6";
import { GiHouse } from "react-icons/gi";
import { FaRegCircle } from "react-icons/fa";
import { RiPagesLine } from "react-icons/ri";
import { AiOutlineContainer } from "react-icons/ai";
import { FaGraduationCap } from "react-icons/fa6";
import { IoCarOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { IoChatbubblesOutline } from "react-icons/io5";
import { FiCalendar } from "react-icons/fi";
import { LuSquareDashedKanban } from "react-icons/lu";
import { TbAlignBoxCenterStretch } from "react-icons/tb";
import { LuUserRound } from "react-icons/lu";
import { MdLock } from "react-icons/md";
import { LiaPagerSolid } from "react-icons/lia";
import { FaRegEnvelopeOpen } from "react-icons/fa";
import { FaRegWindowMinimize } from "react-icons/fa";
import { GoInbox } from "react-icons/go";
import { BiNews } from "react-icons/bi";
import { FiTable } from "react-icons/fi";
import { MdOutlineTableView } from "react-icons/md";
import { RiTableAltLine } from "react-icons/ri";
import { FaRegDotCircle } from "react-icons/fa";
import { FaChartSimple } from "react-icons/fa6";
import { MdFoundation } from "react-icons/md";
import { CgCommunity } from "react-icons/cg";
import { RiMenuSearchLine } from "react-icons/ri";
import { MdOutlineSportsBasketball } from "react-icons/md";
import { PiDeviceTabletDuotone } from "react-icons/pi";
import { FiMoreHorizontal } from "react-icons/fi";
import { IoIosSearch } from "react-icons/io";
import { RiStarLine } from "react-icons/ri";
import { MdLightMode } from "react-icons/md";
import { TiTree } from "react-icons/ti";
import { RiSortAlphabetAsc } from "react-icons/ri";
import { FaCreativeCommonsSa } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { RxBoxModel } from "react-icons/rx";
import { Link } from "react-router-dom";


const Sidebars = () => {
  return (
    <div className="bg-[#F4F5FA]  ">
      <div className="flex ml-4 mt-3 ">
        <div>
          <DiAngularSimple className="size-12" />
        </div>
        <div>
          <p className="text-2xl text-gray-700 font-bold mt-1">MATERIO</p>
        </div>
        <div>
          <FaRegCircleDot className="ml-12 mt-3 size-4 text-gray-500 " />
        </div>
      </div>
      <div className="flex ml-4 mt-6  border border-gray-400 max-w-fit py-2 px-2 rounded-full bg-slate-100">
        <div>
          <GiHouse className="size-6 " />
        </div>
        <div>
          <p className="font-light  text-1xl ml-3">Dashboards</p>
        </div>
        <div>
          <p className=" mx-8 border-1 rounded-full px-2 bg-red-500 text-white">
            5
          </p>
        </div>
      </div>

      <div className="flex mx-4 my-2  border-gray-400 max-w-fit py-2 px-2 rounded-full bg-slate-400  ">
        <div>
          <FaRegCircle className="size-3 my-2" />
        </div>
        <div>
          <p className="mx-4">CRM</p>
        </div>
        <div>
          <p className=" mx-14  border-1 rounded-full px-2  text-slate-400">
            .
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3  hover:bg-slate-200 rounded-full p-1">
        <div>
          <FaRegCircle className="size-3 my-2  text-slate-600" />
        </div>
        <div>

          <Link to="/navbar">
            <p className="mx-4 font-normal text-1xl text-slate-600">
              Analytics
            </p>
          </Link>
          
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaRegCircle className="size-3 my-2  text-slate-600" />
        </div>
        <div>
          <Link to="/main">
            <p className="mx-4 font-normal text-1xl  text-slate-600">
              eCommerce
            </p>
          </Link>
        </div>
      </div>
      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaRegCircle className="size-3 my-2  text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Academy</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaRegCircle className="size-3 my-2  text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Logistics</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <RiPagesLine className="size-5 my-1  text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Front Pages
          </p>
        </div>
      </div>
      <div className="flex mx-2 my-6   ">
        <div>
          <p className="mx-4 font-light   text-slate-600">Apps & pages</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <AiOutlineContainer className="size-5   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">eCommerce</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaGraduationCap className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Academy</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <IoCarOutline className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Logistics</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <HiOutlineMail className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Email</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <IoChatbubblesOutline className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Chat</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FiCalendar className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Calendar</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <LuSquareDashedKanban className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Kanban</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <TbAlignBoxCenterStretch className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Invoice</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <LuUserRound className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">User</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <MdLock className="size-6  text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Roles & Permission
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <LiaPagerSolid className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Pages</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaRegEnvelopeOpen className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Auth Pages
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaRegWindowMinimize className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Wizard Examples
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <GoInbox className="size-6  text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Dialog Examples
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <BiNews className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Widget Examples
          </p>
        </div>
      </div>

      <div className="flex mx-2 my-6   ">
        <div>
          <p className="mx-4 font-light   text-slate-600">Forms & Tables</p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <FiTable className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Form Layouts
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <MdOutlineTableView className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Form Validation
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3    hover:bg-slate-200 rounded-full p-1">
        <div>
          <FaRegWindowMinimize className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Form Wizard
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <RiTableAltLine className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            React Table
          </p>
        </div>
      </div>
      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaRegDotCircle className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Form Elements
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <BiNews className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            MUI Tables
          </p>
        </div>
      </div>

      <div className="flex mx-2 my-6   ">
        <div>
          <p className="mx-4 font-light   text-slate-600">Charts & Misc</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FaChartSimple className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Charts</p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <MdFoundation className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Foundation
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <CgCommunity className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Components
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <RiMenuSearchLine className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Menu Examples
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <MdOutlineSportsBasketball className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Raise Support
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <PiDeviceTabletDuotone className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">
            Documentation
          </p>
        </div>
      </div>

      <div className="flex mx-6 my-3   hover:bg-slate-200 rounded-full p-1 ">
        <div>
          <FiMoreHorizontal className="size-6   text-slate-600" />
        </div>
        <div>
          <p className="mx-4 font-normal text-1xl  text-slate-600">Others</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebars;