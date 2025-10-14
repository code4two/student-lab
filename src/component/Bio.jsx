const Bio = ({ BioImage, BioTitle, BioDescription }) => {
  return (
    <section className="flex flex-col justify-center items-center font-bold px-2 py-5">
      <div className="mb-2">
        <img className="rounded-full h-18 w-18" src={BioImage} alt="BioLogo" />
      </div>
      <div className="mb-1 font-semi-bold text-md text-center">{BioTitle}</div>
      <div className="font-semibold text-sm text-center">{BioDescription}</div>
    </section>
  );
};

export default Bio;
