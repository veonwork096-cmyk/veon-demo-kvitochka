// Small progressive enhancements: channel sheet, mobile menu, catalog chips. All content works without them.
import { contacts } from "../data/site";

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- channel sheet ---------- */
const sheet = document.querySelector<HTMLDialogElement>("[data-sheet]");
if (sheet && typeof sheet.showModal === "function") {
  const title = sheet.querySelector<HTMLElement>("[data-sheet-title]")!;
  const item = sheet.querySelector<HTMLElement>("[data-sheet-item]")!;
  const name = sheet.querySelector<HTMLElement>("[data-sheet-name]")!;
  const copyBtn = sheet.querySelector<HTMLButtonElement>("[data-sheet-copy]")!;
  const copyLabel = sheet.querySelector<HTMLElement>("[data-sheet-copy-label]")!;
  const copied = sheet.querySelector<HTMLElement>("[data-sheet-copied]")!;
  const wa = sheet.querySelector<HTMLAnchorElement>('[data-ch="whatsapp"]')!;
  const mail = sheet.querySelector<HTMLAnchorElement>('[data-ch="mail"]')!;
  let opener: HTMLElement | null = null;

  const open = (trigger: HTMLElement) => {
    opener = trigger;
    const bouquet = trigger.dataset.bouquet ?? "";
    const text = bouquet ? `Хочу замовити: ${bouquet}` : "Хочу замовити букет";
    title.textContent = bouquet ? "Замовити букет" : "Написати менеджеру";
    name.textContent = bouquet;
    item.hidden = !bouquet;
    copyLabel.textContent = "Скопіювати назву";
    copied.textContent = "";
    wa.href = `${contacts.whatsapp}?text=${encodeURIComponent(text)}`;
    mail.href = `mailto:${contacts.email}?subject=${encodeURIComponent(bouquet ? `Замовлення: ${bouquet}` : "Замовлення букета")}`;
    sheet.showModal();
  };

  document.addEventListener("click", (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("[data-order]");
    if (!t) return;
    e.preventDefault();
    closeMenu(false);
    open(t);
  });

  sheet.querySelector("[data-sheet-close]")?.addEventListener("click", () => sheet.close());
  // click on the backdrop (outside the panel) closes
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => { opener?.focus(); opener = null; });

  copyBtn.addEventListener("click", async () => {
    const value = name.textContent ?? "";
    try {
      await navigator.clipboard.writeText(value);
      copyLabel.textContent = "Скопійовано";
      copied.textContent = `Назву «${value}» скопійовано`;
    } catch {
      copyLabel.textContent = "Виділіть назву вручну";
    }
  });
}

/* ---------- mobile menu ---------- */
const menu = document.querySelector<HTMLElement>("[data-menu]");
const menuOpen = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const menuClose = document.querySelector<HTMLButtonElement>("[data-menu-close]");

function closeMenu(returnFocus = true) {
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  menu.classList.remove("is-open");
  document.documentElement.style.removeProperty("overflow");
  menuOpen?.setAttribute("aria-expanded", "false");
  if (returnFocus) menuOpen?.focus();
}
if (menu && menuOpen) {
  menuOpen.addEventListener("click", () => {
    menu.hidden = false;
    menu.classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
    menuOpen.setAttribute("aria-expanded", "true");
    menu.querySelector<HTMLElement>("a, button")?.focus();
  });
  menuClose?.addEventListener("click", () => closeMenu());
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest('a[href^="#"]')) closeMenu(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  // keep Tab inside the open menu
  menu.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = [...menu.querySelectorAll<HTMLElement>("a, button")];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) closeMenu(false); });
}

/* ---------- mobile action bar: show after the hero ---------- */
const bar = document.querySelector<HTMLElement>(".bar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    bar.classList.toggle("is-shown", !e.isIntersecting && e.boundingClientRect.top < 0);
  }, { threshold: 0 }).observe(hero);
} else bar?.classList.add("is-shown");

/* ---------- catalog chips ---------- */
const chips = document.querySelector<HTMLElement>("[data-chips]");
const grid = document.querySelector<HTMLElement>("[data-grid]");
const status = document.querySelector<HTMLElement>("[data-filter-status]");
if (chips && grid) {
  const cards = [...grid.querySelectorAll<HTMLElement>(".card")];
  chips.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter!;
    chips.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    let shown = 0;
    for (const c of cards) {
      const match = f === "all" || (c.dataset.cats ?? "").split(" ").includes(f);
      c.hidden = !match;
      if (match) {
        shown++;
        if (!reduce()) {
          c.classList.add("is-entering");
          requestAnimationFrame(() => requestAnimationFrame(() => c.classList.remove("is-entering")));
        }
      }
    }
    if (status) status.textContent = `Показано букетів: ${shown}`;
  });
}
