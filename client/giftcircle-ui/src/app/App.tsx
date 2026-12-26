import { BrowserRouter, Route, Routes } from "react-router-dom";
import { GiftScenePreviewPage } from "../pages/GiftScenePreviewPage";
import { HomePage } from "../pages/HomePage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {import.meta.env.DEV && (
          <Route path="/dev/gift-scene" element={<GiftScenePreviewPage />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}
