import type Lenis from "lenis";

// The running Lenis instance (null with reduced motion), so other components
// can pause scrolling, e.g. while the mobile menu is open.
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};
export const getLenis = () => instance;
