import profilePic from "../assets/profilePic.jpg";
import { IoNotifications } from "react-icons/io5";

const TopBar = () => {
  return (
    <section className="col-span-10 bg-green-900 text-white font-bold hidden md:block">
      <nav className="flex flex-row justify-end items-center text-xl gap-6 py-2 px-4 sm:px-8 mt-5 bg-cyan-400 shadow-amber-300 shadow-md">
        <div className="flex flex-row justify-between items-center">
          <a href="#">
            <img
              className="rounded-full w-13 h-13 mx-3"
              src={profilePic}
              alt="profile pic"
            />
          </a>
          <h2 className="font-bold text-white">Mark Zukerberg</h2>
        </div>
        <div className="items-center text-white text-3xl">
          <a href="#">
            <IoNotifications />
          </a>
        </div>
      </nav>
    </section>
  );
};

export default TopBar;
