// «Зараз» marker on every Стрічка дня: current Kyiv time, fill to the current hour when the strip enters the screen.
// Without JS the strip stays static and complete; prefers-reduced-motion shows the final state at once (CSS).
const kyivNow = (): { h: number; m: number } => {
  const parts = new Intl.DateTimeFormat("uk-UA", { timeZone: "Europe/Kyiv", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { h: get("hour"), m: get("minute") };
};

const pad = (n: number) => String(n).padStart(2, "0");

function update(strip: HTMLElement) {
  const from = Number(strip.dataset.from ?? 6);
  const to = Number(strip.dataset.to ?? 23);
  const { h, m } = kyivNow();
  const t = h + m / 60;
  const frac = Math.min(1, Math.max(0, (t - from) / (to - from)));
  const text = strip.querySelector<HTMLElement>(".strip__now-text");
  if (!text) return;
  let label = `Зараз ${h}:${pad(m)} у Києві`;
  if (t < from) label += `, доставка з ${from}:00`;
  if (t >= to) label += `, доставка завтра з ${from}:00`;
  text.textContent = label;
  strip.style.setProperty("--now-frac", String(frac));
  strip.style.setProperty("--now-pos", `${frac * 100}%`);
  strip.dataset.align = frac < 0.12 ? "start" : frac > 0.88 ? "end" : "center";
  strip.classList.add("has-now");
}

const strips = document.querySelectorAll<HTMLElement>("[data-strip]");
strips.forEach(update);
window.setInterval(() => strips.forEach(update), 60_000);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  strips.forEach((s) => s.classList.add("is-on"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        // next frame so the transition starts from 0
        requestAnimationFrame(() => (e.target as HTMLElement).classList.add("is-on"));
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.4 });
  strips.forEach((s) => io.observe(s));
}

// Mobile bar caption: after 21:00 (managers' hours end) the caption honestly says when they answer.
const barNote = document.querySelector<HTMLElement>("[data-managers-note]");
if (barNote) {
  const { h } = kyivNow();
  if (h >= 21 || h < 6) barNote.textContent = "Менеджери відповідять з 6:00";
}
