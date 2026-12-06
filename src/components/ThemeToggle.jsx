import { useLayoutEffect, useState } from "react";
import "./ThemeToggle.css";

const STORAGE_KEY = "prempscode-theme";
const NEXT_THEME = {
  light: "dark",
  dark: "light",
};

const ThemeIcon = ({ theme }) => {
  if (theme === "light") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
    </svg>
  );
};

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem(STORAGE_KEY);
  return savedTheme === "light" ? "light" : "dark";
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const nextTheme = NEXT_THEME[theme];

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Theme: ${theme}. Switch to ${nextTheme}.`}
      title={`Theme: ${theme} (switch to ${nextTheme})`}
      onClick={() => setTheme((currentTheme) => NEXT_THEME[currentTheme])}
    >
      <ThemeIcon theme={theme} />
    </button>
  );
};

export default ThemeToggle;
