const Card = ({ CardTitle }) => {
  return (
    <section className="bg-white text-black font-bold flex flex-col text-md border-1 rounded-md shadow-2xs shadow-red-300 p-4">
      <div className="my-2">
        <h1>{CardTitle}</h1>
      </div>
      <div className="flex justify-between mb-2">
        <button type="button">Edit</button>
        <button type="button">Delete</button>
      </div>
    </section>
  );
};

export default Card;
