const Bio = ({ BioImage, BioTitle, BioDescription }) => {
  return (
    <section className="flex flex-col justify-center items-center font-bold px-5 mt-5">
      <div className="mb-2">
        <img className="rounded-full h-15 w-15" src={BioImage} alt="BioLogo" />
      </div>
      <div className="mb-1">{BioTitle}</div>
      <div className="mb-2 text-center">{BioDescription}</div>
    </section>
  );
};

export default Bio;
