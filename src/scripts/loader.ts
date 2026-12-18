const LOADER_ID = "site-loader";
const HIDDEN_CLASS = "is-hidden";
const LOCK_CLASS = "loader-loading";

/** Tiempo mínimo visible para que el loader no parpadee en cargas rápidas. */
const MIN_VISIBLE_MS = 500;
/** Tope de seguridad: nunca dejamos el sitio bloqueado por un recurso colgado. */
const MAX_WAIT_MS = 10_000;
/** Respaldo por si `transitionend` no se dispara (pestaña en segundo plano, etc.). */
const FADE_FALLBACK_MS = 900;

let initialized = false;

export function initLoader(): void {
  if (initialized) return;

  const loader = document.getElementById(LOADER_ID);

  // Si el loader no está en el DOM, liberamos el scroll que bloquea el script inline.
  if (!loader) {
    document.documentElement.classList.remove(LOCK_CLASS);
    return;
  }

  initialized = true;

  const startedAt = performance.now();
  let hidden = false;

  const finish = (): void => {
    if (hidden) return;
    hidden = true;

    loader.classList.add(HIDDEN_CLASS);
    loader.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove(LOCK_CLASS);

    const remove = (): void => loader.remove();
    loader.addEventListener("transitionend", remove, { once: true });
    window.setTimeout(remove, FADE_FALLBACK_MS);
  };

  const hide = (): void => {
    const elapsed = performance.now() - startedAt;

    if (elapsed >= MIN_VISIBLE_MS) {
      finish();
      return;
    }

    window.setTimeout(finish, MIN_VISIBLE_MS - elapsed);
  };

  if (document.readyState === "complete") {
    hide();
  } else {
    window.addEventListener("load", hide, { once: true });
  }

  window.setTimeout(hide, MAX_WAIT_MS);

  // Al volver desde el historial (bfcache) el loader no debe reaparecer.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) finish();
  });
}
