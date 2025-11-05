import CardCourse from "./UI/CardCourse";
import { batchData } from "../data/batchData";
import { useParams } from "react-router-dom";

export default function ListCardCourse() {
  return (
    <div className="grid w-full h-fit grid-cols-1 p-4 gap-6">
      {batch.courses.map((course) => (
        <CardCourse
          key={course.id}
          id={course.id}
          judul={course.judul}
          tanggal={course.tanggal}
          deskripsi={course.deskripsi}
        />
      ))}
    </div>
  );
}
