"use client";
import { createElement, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { dishes } from "@/lib/dishes";

export default function Plat() {
  const { id } = useParams();
  const dish = dishes.find((d) => d.id === id);
  const ref = useRef<any>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !dish) return;
    const resize = () => {
      const s = el.getDimensions();
      const f = dish.size / Math.max(s.x, s.z);
      el.scale = `${f} ${f} ${f}`;
      el.updateFraming();
    };
    el.addEventListener("load", resize, { once: true });
    import("@google/model-viewer");
    return () => el.removeEventListener("load", resize);
  }, [dish]);

  if (!dish) return <p>Plat introuvable</p>;

  return (
    <div className="view">
      <h2>{dish.name} - {dish.price} DH</h2>
      {createElement(
        "model-viewer",
        {
          ref,
          src: `/models/${dish.id}.glb`,
          alt: dish.name,
          ar: true,
          "ar-modes": "webxr quick-look",
          "ar-scale": "fixed",
          "camera-controls": true,
          "auto-rotate": true,
          "shadow-intensity": "1",
        },
        createElement("button", { slot: "ar-button", className: "ar" }, "Voir sur ma table")
      )}
    </div>
  );
}
