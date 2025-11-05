import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/Homepage";

import Documentationpage from "./pages/Documentation/page";
import DocumentationFormpage from "./pages/Documentation/Form/page";
import DocumentationBatchpage from "./pages/Documentation/Batch/page";
import DocumentationDetailpage from "./pages/Documentation/Batch/Detail/page";
import DocumentationCoursepage from "./pages/Documentation/Batch/Detail/Course/page";
import SignIn from "./pages/auth/signin/page";
import SignUp from "./pages/auth/signup/page";
import DashboardPage from "./pages/dashboard/page";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth/signin" element={<SignIn />} />
        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/documentation" element={<Documentationpage />} />
        <Route path="/documentation/form" element={<DocumentationFormpage />} />
        <Route path="/batch" element={<DocumentationBatchpage />} />
        <Route path="/batch/:batchId" element={<DocumentationDetailpage />} />
        <Route
          path="/batch/:batchId/:id"
          element={<DocumentationCoursepage />}
        />
      </Routes>
    </BrowserRouter>
  );
}
