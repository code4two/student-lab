import Bio from "./Bio";
import Navbar from "./Navbar";
import profilePic from "../assets/profilePic.jpg";
import viteLogo from "/vite.svg";

import { RxDashboard } from "react-icons/rx";
import { PiStudentBold } from "react-icons/pi";
import { IoMdSchool } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const SideBar = () => {
  return (
    <section className="col-span-2 bg-blue-900 text-white text-xl font-bold h-screen hidden md:block">
      <div className="flex flex-col">
        <div className="px-2 pt-6">
          <div className="flex flex-row gap-2 items-center">
            <img src={viteLogo} alt="student-lab-logo" />
            <h2 className="text-xl">STUDENT LAB</h2>
          </div>
        </div>
        <Bio
          // BioImage="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg"
          BioImage={profilePic}
          BioTitle="Frontend Developer"
          BioDescription="Buiding solution based scalable projects responsive on all screens"
        />
        <div className="px-2 pt-2">
          <Navbar title="Dashboard" Icon2={RxDashboard} SideLink="" />
          <Navbar title="Add New Task" Icon2={PiStudentBold} SideLink="" />
          <Navbar title="Pending Tasks" Icon2={IoMdSchool} SideLink="" />
          <Navbar title="Completed Tasks" Icon2={CgProfile} SideLink="" />
        </div>
        <div className="px-2 bg-red-400">
          <div className="flex items-center">
            <Navbar title="Log out =>" Icon2={CgProfile} SideLink="/" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SideBar;
