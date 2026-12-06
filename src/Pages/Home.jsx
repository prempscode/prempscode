import "./pages.css";
import ResumeButton from "../components/ResumeButton";

const Home = () => {
  return (
    <>
      <title>Prem PS</title>
      <div className="hero-container">
        <div className="data">
          <h1>Hey, I'm Prem 👋</h1>
          <p>
            Building backend systems and web applications with a focus on clean
            architecture, reliability, and performance.
          </p>
          <p>Love learning and bringing creative ideas to life 😎</p>
          <ResumeButton />
        </div>
        <div className="pic">
          <img
            className="pic-image--dark"
            src="/img2.png"
            alt="profile-pic-Prem"
          />
          <img
            className="pic-image--light"
            src="/img3.png"
            alt="profile-pic-Prem"
          />
        </div>
      </div>
    </>
  );
};

export default Home;
