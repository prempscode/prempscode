import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import resumeFile from "../assets/resume/PremPravashSahu-résumé.pdf";
import "./ResumeButton.css";

const CONFETTI_COLORS = ["#ff4d6d", "#ffd23f", "#3bceac", "#4d96ff", "#b967ff"];
const DOWNLOAD_COOLDOWN = 600;

const ResumeButton = ({
  resumeUrl = resumeFile,
  downloadName = "PremPravashSahu-Resume.pdf",
}) => {
  const buttonRef = useRef(null);
  const canvasRef = useRef(null);
  const confettiRef = useRef(null);
  const lastClickRef = useRef(0);
  const celebrationTimeoutRef = useRef(null);
  const [isCelebrating, setIsCelebrating] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return undefined;

    confettiRef.current = confetti.create(canvasRef.current, {
      resize: true,
      useWorker: false,
    });

    return () => {
      window.clearTimeout(celebrationTimeoutRef.current);
      confettiRef.current?.reset();
      confettiRef.current = null;
    };
  }, []);

  const handleClick = () => {
    const now = Date.now();
    if (lastClickRef.current && now - lastClickRef.current < DOWNLOAD_COOLDOWN) {
      return;
    }
    lastClickRef.current = now;

    const downloadLink = document.createElement("a");
    downloadLink.href = resumeUrl;
    downloadLink.download = downloadName;
    downloadLink.hidden = true;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const buttonBounds = buttonRef.current?.getBoundingClientRect();
    if (!buttonBounds || !confettiRef.current) return;

    const origin = {
      x: (buttonBounds.left + buttonBounds.width / 2) / window.innerWidth,
      y: (buttonBounds.top + buttonBounds.height / 2) / window.innerHeight,
    };

    [60, 90, 120].forEach((angle) => {
      confettiRef.current({
        angle,
        disableForReducedMotion: true,
        origin,
        particleCount: 18,
        scalar: 0.9,
        shapes: ["square"],
        spread: 70,
        startVelocity: 35,
        ticks: 120,
        colors: CONFETTI_COLORS,
      });
    });

    window.clearTimeout(celebrationTimeoutRef.current);
    setIsCelebrating(true);
    celebrationTimeoutRef.current = window.setTimeout(
      () => setIsCelebrating(false),
      700,
    );
  };

  return (
    <span
      className={`resume-button-wrap${isCelebrating ? " is-celebrating" : ""}`}
    >
      <button
        ref={buttonRef}
        className="resume-button"
        type="button"
        aria-label="Download resume"
        onClick={handleClick}
      >
        <span className="resume-button__text">Resume</span>
      </button>
      <img
        className="resume-button__crown"
        src="/images/crown.png"
        alt=""
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="resume-button__confetti"
        aria-hidden="true"
      />
    </span>
  );
};

export default ResumeButton;
