/**
 * Development-only cart test mode.
 *
 * Enabled only when:
 * - Next.js is running in development (`next dev`), and
 * - `NEXT_PUBLIC_ARVEN_CART_TEST_MODE=true` is set.
 *
 * Never enables real orders. Production builds always return false because
 * `NODE_ENV` is `"production"` even if the public flag was present in env files.
 */

export function isCartTestMode(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_ARVEN_CART_TEST_MODE === "true"
  );
}

/**
 * Client readiness gate so SSR and the first client paint both report
 * `false`, then enable the real flag after mount (via `useCartTestMode`).
 */
let clientCartModeReady = false;
const cartModeListeners = new Set<() => void>();

export function markCartModeClientReady() {
  if (clientCartModeReady) return;
  clientCartModeReady = true;
  cartModeListeners.forEach((listener) => listener());
}

export function subscribeCartMode(listener: () => void) {
  cartModeListeners.add(listener);
  return () => {
    cartModeListeners.delete(listener);
  };
}

export function getCartTestModeSnapshot() {
  if (!clientCartModeReady) return false;
  return isCartTestMode();
}

export function getCartTestModeServerSnapshot() {
  return false;
}
