const Bio = ({ BioImage, BioTitle, BioDescription }) => {
  return (
    <section className="flex flex-col justify-center items-center font-bold px-5 mt-5">
      <div className="mb-2">
        <img className="rounded-full h-16 w-16" src={BioImage} alt="BioLogo" />
      </div>
      <div className="mb-1 font-semi-bold text-md text-center">{BioTitle}</div>
      <div className="mb-2 font-semibold text-sm text-center">
        {BioDescription}
      </div>
    </section>
  );
};

export default Bio;
