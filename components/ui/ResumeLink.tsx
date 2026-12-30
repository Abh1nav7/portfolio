"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Download, FileText, X } from "lucide-react";
import { profile } from "@/data/profile";
import { publicPath } from "@/lib/site";

function ResumePreview() {
  const [zoomed, setZoomed] = useState(false);
  return (
    <div className="resume-preview">
      <button
        type="button"
        aria-label={zoomed ? "Fit résumé to width" : "Zoom in on résumé"}
        onClick={() => setZoomed(!zoomed)}
        className={zoomed ? "zoomed" : ""}
      >
        <Image src={publicPath("/resume/AbhinavDadwal.webp")} alt="Abhinav Dadwal’s résumé"
          width={1697} height={2400} unoptimized />
      </button>
    </div>
  );
}

export function ResumeLink() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [viewer, setViewer] = useState<"pdf" | "preview" | null>(null);
  const url = profile.resume;

  return (
    <>
      <a className="resume link" href={url} aria-haspopup="dialog" onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
        event.preventDefault();
        setViewer(navigator.pdfViewerEnabled && window.innerWidth > 760 ? "pdf" : "preview");
        dialog.current.showModal();
      }}>
        <FileText size={16} />View résumé
      </a>
      <dialog ref={dialog} className="resume-viewer" aria-label="Abhinav Dadwal’s résumé"
        onClose={() => setViewer(null)}>
        <div className="flex items-center justify-between px-4">
          <a className="link" href={url} download><Download size={16} />Download PDF</a>
          <button type="button" aria-label="Close résumé" className="grid size-11 place-items-center"
            onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        {viewer === "pdf" && (
          <object data={url + "#view=FitH&navpanes=0"} type="application/pdf" aria-label="Résumé PDF">
            <ResumePreview />
          </object>
        )}
        {viewer === "preview" && <ResumePreview />}
      </dialog>
    </>
  );
}
