import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

const DocumentGenerator = lazy(() => import("./pages/DocumentGenerator"));
const VerifyCredential = lazy(() => import("./pages/VerifyCredential"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="bg-grid min-h-screen" aria-label="Loading page" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/verify" element={<VerifyCredential />} />
          <Route path="/admin/documents" element={<DocumentGenerator />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;