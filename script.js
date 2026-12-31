/* ============================================================
   pyngo — progressive enhancements
   ------------------------------------------------------------
   1. Persian copyright year
   2. Click / tap the penguin: hop + star burst
   3. Pointer parallax tilt on the mascot badge
   Everything here is optional: the page works fine without JS.
   ============================================================ */

(function () {
  "use strict";

  const button = document.querySelector(".mascot-button");
  const mascot = button ? button.querySelector(".mascot") : null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 1. Persian copyright year ---------- */
  const toPersianDigits = (value) =>
    String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = toPersianDigits(new Date().getFullYear());
  }

  if (!button || !mascot) return;

  /* ---------- 2. Celebrate: hop + star burst ---------- */
  const STAR_COLORS = ["#d8c5ff", "#bfa0f5", "#e6d9ff", "#ffffff", "#f7c2e0"];
  const STAR_COUNT = 10;

  function hop() {
    mascot.animate(
      [
        { transform: "translateY(0) scale(1, 1)" },
        { transform: "translateY(-16px) scale(1.04, 0.96)", offset: 0.4 },
        { transform: "translateY(0) scale(0.98, 1.03)", offset: 0.75 },
        { transform: "translateY(0) scale(1, 1)" },
      ],
      {
        duration: 560,
        easing: "cubic-bezier(0.3, 1.4, 0.5, 1)",
      }
    );
  }

  function burst() {
    for (let i = 0; i < STAR_COUNT; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.style.setProperty("--size", `${6 + Math.random() * 5}px`);
      particle.style.setProperty("--color", STAR_COLORS[i % STAR_COLORS.length]);
      button.appendChild(particle);

      const angle = (i / STAR_COUNT) * Math.PI * 2 + Math.random() * 0.5;
      const distance = 44 + Math.random() * 40;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const spin = 90 + Math.random() * 160;

      const animation = particle.animate(
        [
          { transform: "translate(0, 0) scale(0.3) rotate(0deg)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(1.05) rotate(${spin}deg)`, opacity: 0 },
        ],
        {
          duration: 650 + Math.random() * 350,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards",
        }
      );

      animation.onfinish = () => particle.remove();
    }
  }

  function celebrate() {
    if (reduceMotion.matches) {
      // no motion: a gentle brightness pulse is enough feedback
      button.animate(
        [{ filter: "brightness(1.25)" }, { filter: "brightness(1)" }],
        { duration: 350, easing: "ease-out" }
      );
      return;
    }

    hop();
    burst();
  }

  button.addEventListener("click", celebrate);

  /* ---------- 3. Pointer parallax tilt ---------- */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  const MAX_TILT = 5; // degrees

  function resetTilt() {
    targetX = 0;
    targetY = 0;
    if (!rafId) rafId = requestAnimationFrame(tiltStep);
  }

  function tiltStep() {
    currentX += (targetX - currentX) * 0.09;
    currentY += (targetY - currentY) * 0.09;

    button.style.setProperty("--tilt-x", `${(-currentY * MAX_TILT).toFixed(2)}deg`);
    button.style.setProperty("--tilt-y", `${(currentX * MAX_TILT).toFixed(2)}deg`);

    if (
      Math.abs(targetX - currentX) > 0.001 ||
      Math.abs(targetY - currentY) > 0.001
    ) {
      rafId = requestAnimationFrame(tiltStep);
    } else {
      rafId = null;
    }
  }

  window.addEventListener("pointermove", (event) => {
    if (!finePointer.matches || reduceMotion.matches) return;

    targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetY = (event.clientY / window.innerHeight - 0.5) * 2;

    if (!rafId) rafId = requestAnimationFrame(tiltStep);
  });

  document.addEventListener("mouseleave", resetTilt);
  window.addEventListener("blur", resetTilt);

  // If the user switches on reduced motion while the page is open, settle flat.
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) resetTilt();
  });
})();
