"use client";

import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";
import { Insignia } from "./Shared";
import { profile } from "@/data/profile";
import { skills, craft } from "@/data/skills";
import { projects } from "@/data/projects";

const commands = new Map([
  ["help", "about  skills  projects  github  leetcode  contact  clear  exit"],
  ["about", profile.name + " — " + profile.bio],
  ["skills", [...skills, craft].map(group => group.items.join(", ")).join("\n")],
  ["projects", projects.map(p => p.name).join("\n")],
  ["github", profile.github],
  ["leetcode", profile.leetcode],
  ["contact", profile.email],
]);

export function Terminal() {
  const ref = useRef<HTMLDialogElement>(null);
  const clicks = useRef<number[]>([]);
  function activate() {
    const now = Date.now();
    clicks.current = [...clicks.current.filter(time => time > now - 2000), now];
    if (clicks.current.length === 3) {
      clicks.current = [];
      ref.current?.showModal();
    }
  }

  const [history, setHistory] = useState<string[]>([]);
  const output = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [history]);
  return (
    <>
      <button type="button" className="insignia" aria-label="Activate three times to open the developer terminal" onClick={activate}>
        <Insignia/>
      </button>
      <dialog className="terminal" aria-label="Developer terminal" ref={ref} onClose={() => setHistory([])}>
        <div className="flex items-center justify-between">
          VOID / Developer mode
          <button aria-label="Close terminal" onClick={() => ref.current?.close()}><X size={20}/></button>
        </div>
        <div ref={output} role="log">Type help to list commands.
          {history.map((message, i) => <p key={i}>{message}</p>)}
        </div>
        <form className="flex gap-3" onSubmit={e => {
          e.preventDefault();
          const input = e.currentTarget.elements.namedItem("command") as HTMLInputElement;
          const cmd = input.value.trim().toLowerCase();
          input.value = "";
          if (cmd === "exit") ref.current?.close();
          else if (cmd === "clear") setHistory([]);
          else if (cmd) setHistory(prev => [...prev.slice(-30), `> ${cmd}\n${commands.get(cmd) ?? "Unknown command. Try help."}`]);
        }}>
          <span>&gt;</span><input aria-label="Command" name="command" autoFocus autoComplete="off" maxLength={80}/>
        </form>
      </dialog>
    </>
  );
}
