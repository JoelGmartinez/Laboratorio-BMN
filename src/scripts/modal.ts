const BOUND_FLAG = "modalBound";

let lastFocused: HTMLElement | null = null;
let openModalEl: HTMLDialogElement | null = null;
let previousBodyOverflow = "";
let previousBodyPaddingRight = "";
let scrollLocked = false;

function lockBodyScroll(): void {
  if (scrollLocked) return;
  scrollLocked = true;

  previousBodyOverflow = document.body.style.overflow;
  previousBodyPaddingRight = document.body.style.paddingRight;

  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  if (scrollbarWidth > 0) {
    const currentPadding = Number.parseFloat(
      window.getComputedStyle(document.body).paddingRight || "0"
    );
    document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
  }

  document.body.style.overflow = "hidden";
}

function unlockBodyScroll(): void {
  if (!scrollLocked) return;
  scrollLocked = false;

  document.body.style.overflow = previousBodyOverflow;
  document.body.style.paddingRight = previousBodyPaddingRight;
}

function getDialogById(id: string): HTMLDialogElement | null {
  const el = document.getElementById(id);
  if (!(el instanceof HTMLDialogElement)) return null;
  if (!el.classList.contains("modal")) return null;
  return el;
}

export function openModal(id: string): void {
  const modal = getDialogById(id);
  if (!modal || modal.open) return;

  if (openModalEl && openModalEl !== modal && openModalEl.open) {
    openModalEl.close();
  }

  if (document.activeElement instanceof HTMLElement) {
    lastFocused = document.activeElement;
  }

  lockBodyScroll();
  openModalEl = modal;

  const scrollableBody = modal.querySelector<HTMLElement>(".modal-body");
  if (scrollableBody) scrollableBody.scrollTop = 0;

  modal.showModal();
}

export function closeModal(modal: HTMLDialogElement): void {
  if (!modal.open) return;
  modal.close();
}

function setupModal(modal: HTMLDialogElement): void {
  if (modal.dataset[BOUND_FLAG] === "true") return;
  modal.dataset[BOUND_FLAG] = "true";

  // Cierre al hacer clic fuera del contenido (.modal-dialog), sobre el ::backdrop
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });

  // Limpieza centralizada: cubre botón cerrar, clic en backdrop y tecla Escape
  modal.addEventListener("close", () => {
    if (openModalEl === modal) openModalEl = null;

    if (!document.querySelector("dialog.modal[open]")) {
      unlockBodyScroll();
    }

    lastFocused?.focus({ preventScroll: true });
    lastFocused = null;
  });

  modal
    .querySelectorAll<HTMLElement>("[data-modal-close]")
    .forEach((button) => {
      if (button.dataset[BOUND_FLAG] === "true") return;
      button.dataset[BOUND_FLAG] = "true";

      button.addEventListener("click", () => {
        closeModal(modal);
      });
    });
}

function openFromUrlIfPresent(): void {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get("modal");
  const hashId = window.location.hash ? window.location.hash.slice(1) : "";
  const targetId = queryId || hashId;

  if (!targetId) return;
  if (!getDialogById(targetId)) return;

  const tryOpen = (): void => {
    if (document.documentElement.classList.contains("loader-loading")) {
      window.setTimeout(tryOpen, 120);
      return;
    }
    openModal(targetId);
  };

  tryOpen();
}

export function initModals(root: ParentNode = document): void {
  root.querySelectorAll<HTMLDialogElement>("dialog.modal").forEach(setupModal);

  root.querySelectorAll<HTMLElement>(".modal-link").forEach((trigger) => {
    if (trigger.dataset[BOUND_FLAG] === "true") return;
    trigger.dataset[BOUND_FLAG] = "true";

    const id = trigger.dataset.modal;
    if (id) {
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-controls", id);
    }

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      if (id) openModal(id);
    });
  });

  if (root === document) {
    openFromUrlIfPresent();
  }
}
