import { Routes, Route } from "react-router-dom";
// import Create from "./pages/Create.jsx";
// import Stats from "./pages/Stats.jsx";
// import Redirect from "./pages/Redirect.jsx";
// import NotFound from "./pages/NotFound.jsx";

export default function RoutesDef() {
  return (
    <Routes>
      <Route path="/" element={<Create />} />
      <Route path="/stats" element={<Stats />} />
      <Route path="/:code" element={<Redirect />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}