"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";

type ZoomableProjectImageProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  children: ReactNode;
};

export function ZoomableProjectImage({
  src,
  alt,
  title,
  width,
  height,
  children,
}: ZoomableProjectImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`${title} 확대`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-400"
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 rounded-md bg-black/80 px-2 py-1 text-xs text-white"
        >
          확대
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={title}
        className="m-auto max-h-[95dvh] max-w-[96vw] overflow-auto rounded-lg border border-white/20 bg-zinc-950 p-3 text-white backdrop:bg-black/85"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left ||
              event.clientX > bounds.right ||
              event.clientY < bounds.top ||
              event.clientY > bounds.bottom
            ) {
              event.currentTarget.close();
            }
          }
        }}
      >
        <form method="dialog" className="mb-3 flex justify-end">
          <button
            type="submit"
            className="rounded-md border border-white/30 px-3 py-1.5 text-sm hover:bg-white/10"
          >
            닫기
          </button>
        </form>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          unoptimized
          className="mx-auto h-auto max-h-[calc(95dvh-5rem)] w-auto max-w-full rounded bg-white object-contain"
        />
      </dialog>
    </>
  );
}
