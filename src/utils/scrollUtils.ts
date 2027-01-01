import { prefersReducedMotion } from "./motion";

/**
 * Scrolls smoothly to a section, moves keyboard focus there, and optionally
 * plays a sound effect
 * @param sectionId - The ID of the section to scroll to
 * @param playSound - Optional function to play a sound effect before scrolling
 */
export const scrollToSection = (sectionId: string, playSound?: () => void) => {
  // Play sound effect if provided
  if (playSound) {
    playSound();
  }

  // Find the target element and scroll to it
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    moveFocus(element);
  }
};

/**
 * Makes the next Tab continue from the element, as a native #link would.
 * Native jumps aren't used because they add history entries the Next.js router
 * doesn't know: going Back to one from another page leaves that page on screen.
 */
const moveFocus = (element: HTMLElement) => {
  // Sections aren't focusable, so make this one focusable until focus leaves
  element.tabIndex = -1;
  element.style.outline = "none";
  element.addEventListener(
    "blur",
    () => {
      element.removeAttribute("tabindex");
      element.style.outline = "";
    },
    { once: true },
  );
  element.focus({ preventScroll: true });
};
