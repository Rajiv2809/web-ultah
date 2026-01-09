import { useRef, useState } from "react";

import photo1 from "./assets/img/photo1.jpeg";
import photo2 from "./assets/img/photo2.jpeg";
import photo3 from "./assets/img/photo3.jpeg";
import photo4 from "./assets/img/photo4.jpeg";
import photo5 from "./assets/img/photo5.jpeg";

export default function PhotoCarousel() {
  const images = [photo1, photo2, photo3, photo4, photo5];

  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);

  const handleStart = (e) => {
    setIsDragging(true);
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches ? e.touches[0].clientX : e.clientX;
    setOffset(currentX - startX.current);
  };

  const handleEnd = () => {
    setIsDragging(false);

    if (offset < -80) next();
    else if (offset > 80) prev();

    setOffset(0);
  };

  const next = () =>
    setIndex((i) => (i + 1) % images.length);

  const prev = () =>
    setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="min-w-[300px] max-w-[500px] min-h-[300px] max-h-[400px] p-4">
      {/* SLIDER */}
      <img src="./assets/icon/kamera.png" alt="" />
      <div
        className="relative h-[360px] overflow-hidden rounded-xl bg-white shadow-lg"
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
      >
        <div
          className={`flex h-full ${
            isDragging ? "" : "transition-transform duration-500 ease-out"
          }`}
          style={{
            transform: `translateX(calc(${-index * 100}% + ${offset}px))`,
          }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className="w-full h-full object-cover flex-shrink-0"
              draggable={false}
            />
          ))}
        </div>
      </div>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`transition-all duration-300 rounded-full
              ${
                index === i
                  ? "w-4 h-4 bg-pink-500 scale-110"
                  : "w-2.5 h-2.5 bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
}
