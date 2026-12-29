import type { PointerEvent } from "react";

// button press, as in Gulf Cryo: scales to 97% and springs back, and always completes even on a quick click
const DOWN = { duration: 130, easing: "cubic-bezier(0.4,0,0.2,1)" };
const UP = { duration: 220, easing: "cubic-bezier(0.34,1.56,0.64,1)" };
const presses = new WeakMap<Element, Animation>();

const down = (event: PointerEvent<HTMLElement>) => {
  if (event.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = event.currentTarget;
  presses.get(el)?.cancel();
  presses.set(el, el.animate([{ scale: 1 }, { scale: 0.97 }], { ...DOWN, fill: "forwards" }));
};

const up = (event: PointerEvent<HTMLElement>) => {
  const el = event.currentTarget;
  const pressed = presses.get(el);
  if (!pressed) return;
  presses.delete(el);
  pressed.finished
    .then(() => {
      el.animate([{ scale: 0.97 }, { scale: 1 }], UP);
      pressed.cancel();
    })
    .catch(() => {});
};

/** spread onto a button or link */
export const press = { onPointerDown: down, onPointerUp: up, onPointerLeave: up, onPointerCancel: up };
