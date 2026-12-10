import { useEffect } from "react";

/** 0 = instant (user asked their OS for less motion), 1 = normal speed */
export const motionSpeed = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? 0 : 1;

/**
 * Stops the page behind a modal from scrolling, for as long as the component
 * that calls this hook is mounted.
 *
 *  - `overflow: hidden` goes on <html> AND <body>: browsers differ on which
 *    one owns the page scroll, so we set both.
 *  - Hiding the scrollbar makes the page 15-17px wider and the content jumps
 *    sideways. We measure the scrollbar first and add the same amount as
 *    padding, so nothing moves.
 *  - We remember the old values and put them back (instead of writing
 *    'unset'), so we never break styles that were already there.
 *  - The lock is released in the effect's cleanup, which runs when the modal
 *    UNMOUNTS. That is after the closing animation, so the page stays locked
 *    while the modal is still fading out.
 */
export function useLockBodyScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const previous = {
      html: html.style.overflow,
      body: body.style.overflow,
      padding: body.style.paddingRight,
    };

    const scrollbarWidth = window.innerWidth - html.clientWidth; // 0 on phones
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      html.style.overflow = previous.html;
      body.style.overflow = previous.body;
      body.style.paddingRight = previous.padding;
    };
  }, []);
}