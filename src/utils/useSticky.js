import { useCallback, useState } from "react";

// Filter state that survives leaving a page and coming back (open an item, press Back):
// the search text and "show more" depth are still there. Kept in memory for the tab's
// lifetime only, so a reload starts clean.
const store = new Map();

export function useSticky(key, initial) {
  const [value, setValue] = useState(() => (store.has(key) ? store.get(key) : initial));
  const set = useCallback((next) => {
    setValue((prev) => {
      const v = typeof next === "function" ? next(prev) : next;
      store.set(key, v);
      return v;
    });
  }, [key]);
  return [value, set];
}
