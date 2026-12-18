const OPEN_CLASS = "nav-menu_visible";
const BOUND_FLAG = "menuBound";

let documentListenersReady = false;

function setMenuState(
  button: HTMLElement,
  menu: HTMLElement,
  open: boolean
): void {
  menu.classList.toggle(OPEN_CLASS, open);
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");

  const icon = button.querySelector("i");
  if (icon) {
    icon.classList.toggle("fa-bars", !open);
    icon.classList.toggle("fa-xmark", open);
  }
}

function getButtonForMenu(menu: HTMLElement): HTMLElement | null {
  return menu.closest("nav")?.querySelector<HTMLElement>(".b-submenu") ?? null;
}

function closeAllMenus(): void {
  document.querySelectorAll<HTMLElement>(`.${OPEN_CLASS}`).forEach((menu) => {
    const button = getButtonForMenu(menu);
    if (button) setMenuState(button, menu, false);
  });
}

function onDocumentClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Node)) return;

  document.querySelectorAll<HTMLElement>(`.${OPEN_CLASS}`).forEach((menu) => {
    const nav = menu.closest("nav");
    if (nav?.contains(target)) return;

    const button = getButtonForMenu(menu);
    if (button) setMenuState(button, menu, false);
  });
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.key === "Escape") closeAllMenus();
}

function onResize(): void {
  if (window.innerWidth > 960) closeAllMenus();
}

export function initMenu(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>(".b-submenu").forEach((button) => {
    if (button.dataset[BOUND_FLAG] === "true") return;

    const nav = button.closest("nav");
    const menu = nav?.querySelector<HTMLElement>(".nav-menu");
    if (!nav || !menu) return;

    button.dataset[BOUND_FLAG] = "true";
    setMenuState(button, menu, false);

    button.addEventListener("click", () => {
      setMenuState(button, menu, !menu.classList.contains(OPEN_CLASS));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(button, menu, false));
    });
  });

  if (documentListenersReady) return;
  documentListenersReady = true;
  document.addEventListener("click", onDocumentClick);
  document.addEventListener("keydown", onKeyDown);
  window.addEventListener("resize", onResize);
}
