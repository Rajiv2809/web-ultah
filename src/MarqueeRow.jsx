export default function MarqueeRow({ images, speed = 30 }) {
  return (
    <div className="marquee-wrapper">
      <div
        className="marquee-track"
        style={{ animationDuration: `${speed}s` }}
      >
        {[...images, ...images].map((img, i) => (
          <div className="marquee-item" key={i}>
            <img src={img} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
