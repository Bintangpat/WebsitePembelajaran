import CardBatch from "./UI/CardBatch";
import { batchData } from "../data/batchData";

export default function ListCardBatch() {
  return (
    <div className="grid w-full h-fit md:grid-cols-2 grid-cols-1 p-4 gap-6">
      {batchData.map((batch) => (
        <CardBatch
          key={batch.id}
          id={batch.id}
          judul={batch.judul}
          tanggal={batch.tanggal}
          deskripsi={batch.deskripsi}
        />
      ))}
    </div>
  );
}
