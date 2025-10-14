import Bio from "./Bio";
import Navbar from "./Navbar";
import profilePic from "../assets/profilePic.jpg";
// import Link from "react-router-dom";

import { RxDashboard } from "react-icons/rx";
import { PiStudentBold } from "react-icons/pi";
import { IoMdSchool } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const SideBar = () => {
  return (
    <section className="col-span-2 bg-blue-900 text-white text-xl font-bold h-screen hidden md:block">
      <div className="flex flex-col">
        <Bio
          // BioImage="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg"
          BioImage={profilePic}
          BioTitle="Frontend Developer"
          BioDescription="Buiding solution based scalable projects responsive on all screens"
        />
        <div className="px-5 pt-2">
          <Navbar
            title="Dashboard"
            Icon2={RxDashboard}
            SideLink="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg"
          />
          <Navbar
            title="Add New Task"
            Icon2={PiStudentBold}
            SideLink="https://www.facebook.com"
          />
          <Navbar
            title="Pending Tasks"
            Icon2={IoMdSchool}
            SideLink="https://www.google.com"
          />
          <Navbar title="Profile" Icon2={CgProfile} />
        </div>
      </div>
    </section>
  );
};

export default SideBar;
