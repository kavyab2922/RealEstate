import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Buy from "./pages/Buy";
import Rent from "./pages/Rent";
import PG from "./pages/PG";
import Commercial from "./pages/Commercial";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Buy />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/pg" element={<PG />} />
        <Route path="/commercial" element={<Commercial />} />
      </Routes>
    </>
  );
}