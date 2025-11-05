import ListCardBatch from "../../../components/ListCardBatch";
import { Link } from "react-router-dom";
import DocumentationLayout from "../layout";
export default function DocumentationBatchpage() {
  return (
    <DocumentationLayout>
      <div className="w-full h-full items-center-safe flex flex-col">
        <div className="w-full md:container h-screen bg-white">
          <div className="w-full h-fit flex p-4 flex-col">
            <h1 className="text-9xl">Batch</h1>
            <Link to="/">
              <button>kembali</button>
            </Link>
          </div>
          <ListCardBatch />
        </div>
      </div>
    </DocumentationLayout>
  );
}
