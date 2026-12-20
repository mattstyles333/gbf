"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/site/photo";

type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  preview?: string;
};

export function Grid({
  images,
  masonry = false,
}: {
  images: Picture[];
  masonry?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const current = index === null ? null : images[index];
  function move(step: number) {
    setIndex((i) =>
      i === null ? null : (i + step + images.length) % images.length,
    );
  }

  return (
    <Dialog
      open={current !== null}
      onOpenChange={(open) => {
        if (!open) setIndex(null);
      }}
    >
      <div
        className={
          masonry
            ? "columns-2 gap-3 md:columns-3 lg:columns-4"
            : "grid grid-cols-2 gap-3 md:grid-cols-3"
        }
      >
        {images.map(({ preview, ...photo }, i) => (
          <button
            key={photo.src}
            type="button"
            aria-haspopup="dialog"
            aria-label={`Enlarge: ${photo.alt}`}
            className={`block w-full cursor-zoom-in overflow-hidden rounded-lg hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-80 ${masonry ? "mb-3 break-inside-avoid" : i === 0 ? "col-span-2 md:row-span-2" : ""}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setIndex(i);
            }}
          >
            <Photo
              {...photo}
              src={preview ?? photo.src}
              priority={masonry && (i === 0 || photo.height > 1.7 * photo.width)}
              sizes={
                masonry
                  ? "(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
                  : i === 0
                    ? "(min-width: 768px) 66vw, 100vw"
                    : "(min-width: 768px) 33vw, 50vw"
              }
              className={
                masonry
                  ? "h-auto w-full"
                  : "aspect-[3/2] h-full w-full object-cover"
              }
            />
          </button>
        ))}
      </div>
      <DialogContent
        className="max-h-[95dvh] overflow-auto p-4 sm:max-w-[min(95vw,1200px)]"
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          opener.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {current && index !== null && (
          <>
            <DialogTitle aria-live="polite" className="pr-12 leading-normal">
              {index + 1} of {images.length} · {current.alt}
            </DialogTitle>
            <Photo
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              priority
              className="h-[min(65dvh,75vw)] w-full object-contain"
            />
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => move(-1)}>
                <ChevronLeft /> Previous
              </Button>
              <Button variant="outline" onClick={() => move(1)}>
                Next <ChevronRight />
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
