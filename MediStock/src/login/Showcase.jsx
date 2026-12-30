import React, { useState } from "react";
import Icon from "../ui/Icon.jsx";
import slides from "./slides.js";

export default function Showcase() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const move = (step) => setIndex((index + step + slides.length) % slides.length);
  return (
    <section className="showcase" aria-label="MediStock features" aria-roledescription="carousel">
      {slides.map(({ photo }, i) => (
        <img key={photo} className={i === index ? "visible" : ""} src={photo} alt=""
          fetchPriority={i === 0 ? "high" : "low"} />
      ))}
      <div className="caption">
        <div aria-live="polite" aria-atomic="true">
          <h2>{slide.title}</h2>
          <p>{slide.copy}</p>
        </div>
        <div className="between slide-controls">
          <div className="row">
            {slides.map(({ title }, i) => (
              <button key={title} aria-label={title} aria-current={i === index}
                onClick={() => setIndex(i)} />
            ))}
          </div>
          <div className="row">
            <button aria-label="Previous feature" onClick={() => move(-1)}><Icon name="arrow" /></button>
            <button aria-label="Next feature" onClick={() => move(1)}><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
