import Bio from "./Bio";

const SideBar = () => {
  return (
    <section className="bg-blue-900 text-white font-bold col-span-2 min-h-screen">
      <div className="flex flex-col p-4">
        <Bio
          BioImage="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg"
          BioTitle="Frontend Developer"
          BioDescription="Buiding solution based scalable projects responsive on all screens"
        />
        <button>Dashboard</button>
        <button>Add New Task</button>
        <button>Pending Tasks</button>
      </div>
    </section>
  );
};

export default SideBar;
