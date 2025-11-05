import { Link } from "react-router-dom";
import { batchData } from "../../../../data/batchData";
import { useParams } from "react-router-dom";
import CardCourse from "../../../../components/UI/CardCourse";
import DocumentationLayout from "../../layout";

export default function DocumentationDetailpage() {
  const { batchId } = useParams();
  const batch = batchData.find((b) => b.id === parseInt(batchId));

  if (!batch) {
    return <p>Course tidak ditemukan.</p>;
  }
  return (
    <DocumentationLayout>
      <div className="w-full h-full items-center-safe flex flex-col">
        <div className="w-full md:container h-screen bg-white">
          <div className="w-full h-fit flex p-4 flex-col">
            <h1 className="text-9xl">Batch</h1>
            <Link to="/batch">
              <button>kembali</button>
            </Link>
          </div>
          <div className="grid w-full h-fit grid-cols-1 p-4 gap-6">
            {batch.courses.map((course) => (
              <CardCourse
                key={course.id}
                id={course.id}
                judul={course.judul}
                tanggal={course.tanggal}
                deskripsi={course.deskripsi}
                batchId={batch.id}
              />
            ))}
          </div>
        </div>
      </div>
    </DocumentationLayout>
  );
}
