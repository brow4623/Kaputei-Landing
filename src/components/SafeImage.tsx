"use client";

import { type ComponentPropsWithoutRef, useState } from "react";

type SafeImageProps = ComponentPropsWithoutRef<"img"> & {
  fallbackSrc?: string;
};

export default function SafeImage({
  fallbackSrc = "/kaputei-placeholder.svg",
  onError,
  src,
  alt,
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      onError={(event) => {
        onError?.(event);
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
