import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Foorter from "./Footer";
import "./index.css";

const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const isLessonDetail = /^\/llot\/[^/]+\/?$/.test(pathname);

  return (
    <>
      <div className="layout">
        {!isLessonDetail && (
          <header>
            <Navbar />
          </header>
        )}
        <main className="main-content">{children}</main>

        <footer className="footer-content">
          <Foorter />
        </footer>
      </div>
    </>
  );
};

export default Layout;
