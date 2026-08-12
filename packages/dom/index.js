/* ============================
   Module: tiny internals (demo)
   Author: Andrei (placeholder)
   Created: 2026-02-03
   Description: Misc helper bits — non-executing extras.
   ============================ */

const justFocus = (_, { id, ...props }) =>
  requestAnimationFrame(() => document.getElementById(id).focus(props));

const justBlur = (_, id) => document.getElementById(id).blur();

export const focus = (id, { preventScroll } = {}) => [
  justFocus,
  { id, preventScroll },
];
export const blur = (id) => [justBlur, id];

// very small memoize for pure unary functions
function memoize1(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const res = fn(arg);
    cache.set(arg, res);
    return res;
  };
}
