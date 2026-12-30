import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { HomeClient } from "@/components/HomeClient";

const PrivacyPolicyPage = lazy(() =>
  import("@/pages/PrivacyPolicyPage").then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeClient />} />
      <Route
        path="/privacy"
        element={
          <Suspense fallback={<div className="min-h-screen bg-brand-bg" />}>
            <PrivacyPolicyPage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
