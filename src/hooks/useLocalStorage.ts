 "use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseLocalStorageResult<T> {
  value: T;
  setValue: (next: T | ((prev: T) => T)) => void;
  ready: boolean;
  reset: () => void;
}

/**
 * Generic typed localStorage hook with SSR safety and error handling.
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  version = 1
): UseLocalStorageResult<T> {
  const [value, setValue] = useState<T>(defaultValue);
  const [ready, setReady] = useState(false);
  const versionRef = useRef<string | null>(null);

  const storageKey = `${key}:v${version}`;

  // Load initial value on the client only.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw !== null) {
        setValue(JSON.parse(raw) as T);
      }
      versionRef.current = storageKey;
    } catch {
      // corrupted or unavailable storage: keep default
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Persist on every change after the first load.
  const isFirst = useRef(true);
  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // quota exceeded or storage unavailable: ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, value]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => (typeof next === "function" ? (next as (p: T) => T)(prev) : next));
  }, []);

  const reset = useCallback(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  return { value, setValue: update, ready, reset };
}
