"use client";

import { useState, useEffect } from "react";
import { useClaimStore } from "@/lib/store";

export function useAutosave() {
  const lastSavedAt = useClaimStore((s) => s.meta.lastSavedAt);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    if (!lastSavedAt) return;
    setShowSaved(true);
    const timer = setTimeout(() => setShowSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [lastSavedAt]);

  return { showSaved, lastSavedAt };
}
