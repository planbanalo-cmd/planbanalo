import React, { useState } from "react";
import "../styles/AboutGallery.css";

const images = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1493244040629-496f6d136cc3",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
];

export default function AboutGallery() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((active + 1) % images.length);
  };

  const prev = () => {
    setActive((active - 1 + images.length) % images.length);
  };

  return (
    <section className="about-gallery">
      <div className="gallery-container">

        <button className="nav left" onClick={prev}>‹</button>

        <div className="gallery-stack">
          {images.map((img, i) => {
            const position = (i - active + images.length) % images.length;

            return (
              <img
                key={i}
                src={img}
                alt=""
                className={`card pos-${position}`}
              />
            );
          })}
        </div>

        <button className="nav right" onClick={next}>›</button>

      </div>
    </section>
  );
}