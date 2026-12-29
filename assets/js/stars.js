/*
 * Starry background with shooting stars for the homepage.
 *
 * Inspiration: "Shooting Stars and Stars Background" from Aceternity UI (Manu Arora),
 * https://ui.aceternity.com/components/shooting-stars-and-stars-background
 * which was originally created by Vijay Verma (@realvjy, https://x.com/realvjy) for figmaplug.in.
 * This is a from-scratch plain-JavaScript version (no React) built for this Jekyll site.
 *
 * Every page load picks a new random seed that drives the whole sky (star layout, twinkle,
 * shooting stars). The seed is logged to the console; put it in SEED to get the same sky again.
 */

// ---- Tunable settings ----
const SEED = null;                  // null = new random sky on each refresh; a number = a fixed sky

// Background stars
const STAR_COUNT = 300;             // number of background stars
const ALL_STARS_TWINKLE = true;     // false = only some stars twinkle (see TWINKLE_PROBABILITY)
const TWINKLE_PROBABILITY = 0.7;    // 0-1 share of stars that twinkle when ALL_STARS_TWINKLE is false
const MIN_TWINKLE_SPEED = 0.5;      // seconds; lower = faster twinkle
const MAX_TWINKLE_SPEED = 1;        // seconds

// Shooting stars
const MIN_DELAY = 3000;             // ms, shortest wait between shooting star attempts (normal mode)
const MAX_DELAY = 6000;             // ms, longest wait between shooting star attempts (normal mode)
const SHOOTING_STAR_CHANCE = 0.7;   // 0-1 chance each attempt actually launches a shooting star (normal mode)
const MIN_SPEED = 10;               // px per frame (at 60fps)
const MAX_SPEED = 30;               // px per frame (at 60fps)
const STAR_WIDTH = 10;              // starting trail length in px (it grows as the star travels)
const STAR_HEIGHT = 1;              // trail thickness in px
const STAR_COLOR = "255, 255, 255"; // RGB of the shooting star head; the trail fades to transparent

// Sky opacity and stargaze mode
const STARS_OPACITY = 0.5;          // 0-1 opacity of the whole sky normally
const STARGAZE_OPACITY = 1;         // 0-1 opacity of the whole sky in stargaze mode
const STARGAZE_GRACE_MS = 500;      // ms after clicking "stargaze" before mouse movement brings the page back
const STARGAZE_SHOOTING_STAR_CHANCE = 1; // 0-1 shooting star chance per attempt in stargaze mode
const STARGAZE_MIN_DELAY = 1200;    // ms, shortest wait between shooting star attempts in stargaze mode
const STARGAZE_MAX_DELAY = 4200;    // ms, longest wait between shooting star attempts in stargaze mode

(function () {
  // Small seeded random number generator (mulberry32): same seed, same sequence.
  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const seed = SEED !== null ? SEED : crypto.getRandomValues(new Uint32Array(1))[0];
  console.log("stars seed:", seed);
  const rand = mulberry32(seed);
  const between = (min, max) => min + rand() * (max - min);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.id = "stars-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;

  // Positions are stored as 0-1 fractions so a resize keeps the same sky instead of reshuffling.
  const stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    const twinkles = ALL_STARS_TWINKLE || rand() < TWINKLE_PROBABILITY;
    stars.push({
      fx: rand(),
      fy: rand(),
      radius: between(0.5, 1),
      opacity: between(0.5, 1),
      twinkleSpeed: twinkles ? between(MIN_TWINKLE_SPEED, MAX_TWINKLE_SPEED) : null,
      phase: rand() * Math.PI * 2,
    });
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduceMotion) drawStars(0);
  }

  function drawStars(now) {
    for (const s of stars) {
      let alpha = s.opacity;
      if (s.twinkleSpeed !== null && !reduceMotion) {
        alpha = 0.5 + Math.abs(Math.sin(now / 1000 / s.twinkleSpeed + s.phase) * 0.5);
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.fx * width, s.fy * height, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ---- Shooting stars ----
  const shooting = [];
  let lastAttemptAt = null;  // time of the previous attempt (null until the first one is scheduled)
  let nextAttemptAt = 0;
  let scheduledStargazing = false;

  // Launch from a random edge, heading diagonally across the screen.
  function launch() {
    const side = Math.floor(rand() * 4);
    let x, y, angle;
    if (side === 0) { x = rand() * width; y = 0; angle = 45; }            // top, heading down-right
    else if (side === 1) { x = width; y = rand() * height; angle = 135; } // right, heading down-left
    else if (side === 2) { x = rand() * width; y = height; angle = 225; } // bottom, heading up-left
    else { x = 0; y = rand() * height; angle = 315; }                     // left, heading up-right
    const rad = (angle * Math.PI) / 180;
    shooting.push({
      x, y,
      dx: Math.cos(rad),
      dy: Math.sin(rad),
      angle: rad,
      speed: between(MIN_SPEED, MAX_SPEED),
      distance: 0,
    });
  }

  function drawShooting(frames) {
    for (let i = shooting.length - 1; i >= 0; i--) {
      const s = shooting[i];
      s.x += s.dx * s.speed * frames;
      s.y += s.dy * s.speed * frames;
      s.distance += s.speed * frames;

      // The trail stretches the farther the star travels.
      const length = STAR_WIDTH * (1 + s.distance / 100);
      if (s.x < -length || s.x > width + length || s.y < -length || s.y > height + length) {
        shooting.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      const gradient = ctx.createLinearGradient(-length, 0, 0, 0);
      gradient.addColorStop(0, `rgba(${STAR_COLOR}, 0)`);
      gradient.addColorStop(1, `rgba(${STAR_COLOR}, 1)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(-length, -STAR_HEIGHT / 2, length, STAR_HEIGHT);
      ctx.restore();
    }
  }

  let last = 0;
  function frame(now) {
    // Measure motion in 60fps frames; cap it so returning to a background tab doesn't jump.
    const frames = last ? Math.min((now - last) / (1000 / 60), 3) : 1;
    last = now;

    // Each mode has its own wait between attempts. When the mode changes, re-pick the wait
    // from the previous attempt so normal mode never tries sooner than MIN_DELAY after it.
    const stargazing = document.body.classList.contains("stargazing");
    const nextDelay = () => stargazing
      ? between(STARGAZE_MIN_DELAY, STARGAZE_MAX_DELAY)
      : between(MIN_DELAY, MAX_DELAY);

    if (lastAttemptAt === null) {
      lastAttemptAt = now;
      nextAttemptAt = now + nextDelay();
      scheduledStargazing = stargazing;
    } else if (stargazing !== scheduledStargazing) {
      nextAttemptAt = lastAttemptAt + nextDelay();
      scheduledStargazing = stargazing;
    }

    if (now >= nextAttemptAt) {
      const chance = stargazing ? STARGAZE_SHOOTING_STAR_CHANCE : SHOOTING_STAR_CHANCE;
      if (rand() < chance) launch();
      lastAttemptAt = now;
      nextAttemptAt = now + nextDelay();
    }

    ctx.clearRect(0, 0, width, height);
    drawStars(now);
    drawShooting(frames);
    requestAnimationFrame(frame);
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  resize();
  if (!reduceMotion) requestAnimationFrame(frame);

  // ---- Stargaze mode ----
  // The "stargaze" button fades out the page and brightens the sky. After a short grace period,
  // moving the mouse or pressing a key brings everything back. Fades are CSS transitions in
  // _sass/_home-styles.scss.
  const root = document.documentElement;
  root.style.setProperty("--stars-opacity", STARS_OPACITY);
  root.style.setProperty("--stargaze-opacity", STARGAZE_OPACITY);

  const button = document.querySelector(".stargaze-btn");
  if (!button) return;

  let stargazingSince = null;

  function exitStargaze() {
    if (stargazingSince === null || performance.now() - stargazingSince < STARGAZE_GRACE_MS) return;
    stargazingSince = null;
    document.body.classList.remove("stargazing");
    window.removeEventListener("mousemove", exitStargaze);
    window.removeEventListener("keydown", exitStargaze);
  }

  button.addEventListener("click", () => {
    stargazingSince = performance.now();
    document.body.classList.add("stargazing");
    window.addEventListener("mousemove", exitStargaze);
    window.addEventListener("keydown", exitStargaze);
  });
})();
