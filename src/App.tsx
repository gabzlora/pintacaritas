import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import Looks from "@/pages/Looks";
import Book from "@/pages/Book";
import Requests from "@/pages/Requests";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/looks" element={<Looks />} />
        <Route path="/book" element={<Book />} />
        <Route path="/requests" element={<Requests />} />
      </Routes>
    </BrowserRouter>
  );
}
