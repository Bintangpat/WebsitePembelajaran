import { Link } from "react-router-dom";

const CardBatch = ({ id, judul, tanggal, deskripsi }) => {
  return (
    <div className="w-full h-fit p-4 bg-neutral-200 rounded-2xl">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row w-full h-fit">
          <h1 className="w-full h-fit text-left text-2xl md:text-4xl font-bold">
            {judul}
          </h1>
          <p className="w-fit h-fit text-base ">{tanggal}</p>
        </div>
        <p className="w-fit h-fit text-sm ">{deskripsi}</p>
        <Link to={`/batch/${id}`}>
          <button className="hover:bg-blue-300 outline-1 text-white outline-blue-500 cursor-pointer bg-blue-700 duration-500 h-fit w-fit py-4 px-4  rounded-2xl">
            Click rene o tak joki
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CardBatch;
