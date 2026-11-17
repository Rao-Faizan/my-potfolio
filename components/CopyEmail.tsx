"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Email copied ✓");
    } catch {
      setLabel("Couldn't copy. Select the address above.");
    }
    window.setTimeout(() => setLabel("Copy email"), 1800);
  };
  return (
    <button className="copy-btn" type="button" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
