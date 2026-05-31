import { Routes, Route } from "react-router-dom";
import BlogCard from "./components/BlogCard";
import CreateBlog from "./pages/CreateBlog";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<BlogCard />} />
        <Route path="/CreateBlog" element={<CreateBlog />} />
      </Routes>
    </>
  );
}

export default App;