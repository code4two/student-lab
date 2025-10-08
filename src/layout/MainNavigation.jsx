import SideBar from "../component/SideBar";
import TopBar from "../component/TopBar";

const MainNavigation = () => {
  return (
    <header className="grid grid-cols-12">
      <SideBar />
      <TopBar />
    </header>
  );
};

export default MainNavigation;
