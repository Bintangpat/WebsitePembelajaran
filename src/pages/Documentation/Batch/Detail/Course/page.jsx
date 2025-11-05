// src/pages/CourseDetail.jsx
import { useParams } from "react-router-dom";
import { batchData } from "../../../../../data/batchData";
import BlockCode from "../../../../../components/UI/CodeBlock";
import DocumentationLayout from "../../../layout";

export default function CourseDetail() {
  const { id } = useParams(); // ID course dari URL
  const courseId = parseInt(id);

  // Cari course di seluruh batch
  const course =
    batchData
      .flatMap((batch) => batch.courses)
      .find((course) => course.id === courseId) || null;

  if (!course) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-semibold">Course tidak ditemukan.</h1>
      </div>
    );
  }

  return (
    <DocumentationLayout>
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-2">{course.judul}</h1>
        <p className="text-gray-500 mb-4">
          Level: {course.level} | Durasi: {course.durasi}
        </p>
        <p className="text-lg mb-6">{course.deskripsi}</p>

        <h2 className="text-2xl font-semibold mb-3">Contoh Kode:</h2>
        <BlockCode codeString={course.code} />
      </div>
    </DocumentationLayout>
  );
}
