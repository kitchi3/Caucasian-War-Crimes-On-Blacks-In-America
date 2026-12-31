import type { JSX } from "react";

export interface TimelineFigureProps {
  src: string;
  alt: string;
  caption: string;
  year: string;
}

export function TimelineFigure({
  src,
  alt,
  caption,
  year,
}: TimelineFigureProps): JSX.Element {
  return (
    <figure className="timeline-figure">
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>
        <span className="year">{year}</span> {caption}
      </figcaption>
    </figure>
  );
}
