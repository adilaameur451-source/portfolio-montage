export function sky(c: HTMLCanvasElement) {
  const g = c.getContext("2d")!,
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  let w = 0,
    h = 0,
    t = 0,
    last = 0,
    id = 0,
    x = 0,
    y = 0,
    a = 0,
    b = 0,
    next = 4,
    sx = 0,
    sy = 0;
  const rand = Math.random,
    stars = Array.from({ length: 650 }, () => ({
      u: rand(),
      v: rand(),
      z: rand(),
      p: rand() * 7,
    }));
  function draw(now: number) {
    const still = motion.matches;
    if (!still && last) t += Math.min(0.05, (now - last) / 1000);
    last = now;
    a = still ? 0 : a + (x - a) * 0.045;
    b = still ? 0 : b + (y - b) * 0.045;
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < Math.min(650, 80 + (w * h) / 1900); i++) {
      const { u, v, z, p } = stars[i],
        speed = 4 + z * z * 21;
      const X = ((u * (w + 50) + speed * t + 25 + a * z) % (w + 50)) - 25,
        Y = ((v * (h + 50) + speed * t * 0.28 + 25 + b * z) % (h + 50)) - 25;
      g.globalAlpha =
        (0.45 + 0.53 * z) * (0.73 + 0.27 * Math.sin(p + t * (1 + z * 2)));
      g.fillStyle = i % 5 ? "#edfaff" : "#64ffe1";
      g.beginPath();
      g.arc(X, Y, 0.4 + z ** 4 * 1.15, 0, 7);
      g.fill();
      if (z > 0.975) {
        g.fillRect(X - 4, Y - 0.35, 8, 0.7);
        g.fillRect(X - 0.35, Y - 4, 0.7, 8);
      }
    }
    const d = t - next;
    if (!still && d >= 0 && d < 1) {
      const X = sx - d * 370,
        Y = sy + d * 148;
      const grad = g.createLinearGradient(X, Y, X + 125, Y - 50);
      grad.addColorStop(0, "white");
      grad.addColorStop(1, "transparent");
      g.globalAlpha = Math.sin(d * Math.PI);
      g.strokeStyle = grad;
      g.beginPath();
      g.moveTo(X, Y);
      g.lineTo(X + 125, Y - 50);
      g.stroke();
    } else if (d >= 1) {
      next = t + 6 + rand() * 8;
      sx = w * (0.45 + rand() * 0.55);
      sy = h * rand() * 0.42;
    }
    if (!still && !document.hidden) id = requestAnimationFrame(draw);
  }
  function reset() {
    cancelAnimationFrame(id);
    last = 0;
    const r = Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.6);
    w = c.clientWidth;
    h = c.clientHeight;
    c.width = w * r;
    c.height = h * r;
    g.scale(r, r);
    sx = w * 0.85;
    sy = h * 0.1;
    draw(performance.now());
  }
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      x = (e.clientX / w - 0.5) * 32;
      y = (e.clientY / h - 0.5) * 32;
    }
  });
  addEventListener("resize", reset);
  motion.addEventListener("change", reset);
  document.addEventListener("visibilitychange", reset);
  reset();
}
