"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function KratosDemo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <figure className="mx-auto w-full max-w-4xl">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the Kratos demo screenshot"
          className="group block w-full overflow-hidden border border-foreground/20 bg-background text-left"
        >
          <div className="flex items-center gap-1.5 border-b border-foreground/15 px-3 py-2">
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="ml-2 font-mono text-[10px] text-foreground/40">
              kratos — demo
            </span>
            <span className="ml-auto font-mono text-[10px] text-foreground/40 sm:hidden">
              tap to zoom
            </span>
          </div>
          <Image
            src="/kratos-demo.png"
            alt="Kratos running in the terminal"
            width={1920}
            height={1080}
            quality={100}
            className="h-auto w-full transition-opacity duration-200 group-hover:opacity-90"
          />
        </button>
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kratos demo screenshot"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close screenshot"
            className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center border border-white/20 bg-black/60 text-white/80 transition-colors hover:text-white"
          >
            <X className="size-5" />
          </button>
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-full max-w-full overflow-auto overscroll-contain"
          >
            <Image
              src="/kratos-demo.png"
              alt="Kratos running in the terminal"
              width={1920}
              height={1080}
              quality={100}
              className="h-auto w-[1600px] max-w-none"
            />
          </div>
        </div>
      )}
    </>
  );
}
