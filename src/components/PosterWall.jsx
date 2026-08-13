import { useState } from "react";

export default function PosterWall({ posters, className = "" }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMouseMove = ({ clientX, clientY }) => setTilt({
    x: (clientX / window.innerWidth - .5) * 10,
    y: (clientY / window.innerHeight - .5) * 8,
  });
  return <div className={`poster-wall ${className}`} onMouseMove={onMouseMove} aria-hidden="true" style={{ transform: `scale(1.08) rotateY(${tilt.x}deg) rotateX(${-tilt.y}deg)` }}>
    {posters.map((poster, index) => <div className="poster" key={`${poster}-${index}`} style={{ backgroundImage: `url(${poster})` }} />)}
  </div>;
}
