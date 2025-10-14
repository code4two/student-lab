import { Link } from "react-router-dom";

const Navbar = ({ title, Icon2, SideLink }) => {
  return (
    <div className="flex flex-row mb-3 items-center gap-3 hover:bg-white hover:rounded-xl hover:text-blue-900 p-3 cursor-pointer text-lg font-semibold">
      <div>{Icon2 && <Icon2 />}</div>
      <div>
        <Link to={SideLink}>{title}</Link>
      </div>
    </div>
  );
};

export default Navbar;
