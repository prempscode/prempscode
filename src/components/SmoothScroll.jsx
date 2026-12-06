import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SmoothScroll = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetY = window.scrollY;
    let animationFrame = null;
    let originalScrollBehavior = "";

    const getMaxScroll = () =>
      Math.max(0, root.scrollHeight - window.innerHeight);

    const canScrollInside = (target, deltaY) => {
      let element = target instanceof Element ? target : null;

      while (
        element &&
        element !== root &&
        element !== document.body
      ) {
        const overflowY = window.getComputedStyle(element).overflowY;
        const isScrollable =
          /auto|scroll|overlay/.test(overflowY) &&
          element.scrollHeight > element.clientHeight;

        if (isScrollable) {
          const atTop = element.scrollTop <= 0;
          const atBottom =
            element.scrollTop + element.clientHeight >=
            element.scrollHeight - 1;

          if (deltaY < 0 ? !atTop : !atBottom) {
            return true;
          }
        }

        element = element.parentElement;
      }

      return false;
    };

    const animateScroll = () => {
      const currentY = window.scrollY;
      const remaining = targetY - currentY;

      if (Math.abs(remaining) < 3) {
        window.scrollTo(0, targetY);
        animationFrame = null;
        root.style.scrollBehavior = originalScrollBehavior;
        return;
      }

      window.scrollTo(0, currentY + remaining * 0.16);
      animationFrame = window.requestAnimationFrame(animateScroll);
    };

    const handleWheel = (event) => {
      if (
        reducedMotion.matches ||
        event.defaultPrevented ||
        !event.cancelable ||
        event.ctrlKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (
        target &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      const multiplier =
        event.deltaMode === 1
          ? 40
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;
      const deltaY = event.deltaY * multiplier;

      if (!deltaY || canScrollInside(target, deltaY)) {
        return;
      }

      if (animationFrame === null) {
        targetY = window.scrollY;
      }

      const nextTarget = Math.min(
        getMaxScroll(),
        Math.max(0, targetY + deltaY),
      );

      if (nextTarget === targetY) {
        return;
      }

      event.preventDefault();
      targetY = nextTarget;

      if (animationFrame === null) {
        originalScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        animationFrame = window.requestAnimationFrame(animateScroll);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        root.style.scrollBehavior = originalScrollBehavior;
      }
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname]);

  return null;
};

export default SmoothScroll;
