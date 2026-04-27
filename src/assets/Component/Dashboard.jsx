import React from "react";
import Sidebars from "./Sidebars";
import Navbar from "./Navbar";
import SideBar from "./SideBar";
import ApexChart from "./ApexChart";
import Column from "./Column";
import Charts from "./Charts";
import Graphs from "./Graphs";
const Dashboard = () => {
  return (
    <>
      <div className="flex bg-[#F4F5FA]">
        <Sidebars />
        <div className="">
          <Navbar />
          <SideBar />

          <div className="flex">
<div className="flex justify-around gap-4 mt-4 ">
<Charts />
</div>
<div className="w-80 mr-5">
  <Column/>
</div>
        </div>  
        
        </div>
      </div>
    </>
  );
};

export default Dashboard;
