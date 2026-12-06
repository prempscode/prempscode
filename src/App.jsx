import { Route, Routes, BrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import LLOT from "./Pages/LLOT";
import About from "./Pages/About";
import LessonDetail from "./Pages/LessonDetail";
import College from "./Pages/College";
import Project from "./Pages/Project";
import SmoothScroll from "./components/SmoothScroll";

const App = () => {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/llot" element={<LLOT />} />
          <Route path="/llot/:id" element={<LessonDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/college" element={<College />} />
           <Route path="/projects" element={<Project />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
