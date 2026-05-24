"use client";
import { useEffect, useRef, useState } from "react";
import Globe from "react-globe.gl";
export default function GlobeComponent() {
  const globeEl = useRef(null);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [arcsData, setArcsData] = useState([]);
  useEffect(() => {
    setTimeout(() => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }, 0);
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
      globeEl.current.controls().enableZoom = false;
      globeEl.current.pointOfView({ altitude: 2 });
    }
    const N = 20;
    setTimeout(() => {
      setArcsData(
        [...Array(N).keys()].map(() => ({
          startLat: (Math.random() - 0.5) * 180,
          startLng: (Math.random() - 0.5) * 360,
          endLat: (Math.random() - 0.5) * 180,
          endLng: (Math.random() - 0.5) * 360,
          color: ["#C5A880", "#0F172A", "#D4AF37"][
            Math.round(Math.random() * 2)
          ],
        })),
      );
    }, 0);
  }, []);
  if (windowSize.width === 0) return null;
  return (
    <div className="absolute inset-0 z-0 flex items-center justify-end overflow-hidden opacity-30 md:opacity-50 pointer-events-none md:pointer-events-auto mix-blend-screen scale-[1.5] md:scale-100 translate-x-[30%] md:translate-x-0">
      <Globe
        ref={globeEl}
        width={windowSize.width > 768 ? windowSize.width / 2 : windowSize.width}
        height={windowSize.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        arcsData={arcsData}
        arcColor="color"
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={1500}
        arcsTransitionDuration={1000}
        atmosphereColor="#C5A880"
        atmosphereAltitude={0.15}
      />
    </div>
  );
}
