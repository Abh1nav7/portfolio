"use client";

import { Check, Copy } from "lucide-react";
import { useState, useEffect } from "react";
import { profile } from "@/data/profile";

export function CopyEmail() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2800);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <button className="copy" aria-label="Copy email address" onClick={async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        setMessage("Copied");
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(document.getElementById("email")!);
        selection?.removeAllRanges();
        selection?.addRange(range);
        setMessage("Select copy");
      }
    }}>
      {message === "Copied" ? <Check size={18}/> : <Copy size={18}/>}
      <span role="status" className="mono">{message}</span>
    </button>
  );
}
