const FilledCard = ({ cardImage, cardH1, cardDescription }) => {
  return (
    <div className="bg-blue-900 p-8 rounded-t-2xl flex flex-col justify-center items-center text-white font-bold">
      <div className="mb-2">
        <img
          className="rounded-full h-20 w-20"
          src={cardImage}
          alt="companyLogo"
        />
      </div>
      <div className="mb-2">
        <h1 className="text-4xl text-center">{cardH1}</h1>
      </div>
      <div>
        <p className="text-gray-300 font-semibold text-xl text-center">
          {cardDescription}
        </p>
      </div>
    </div>
  );
};

export default FilledCard;
