"use client";
import { useState } from "react";
import QRCode from "qrcode";
import { dishes, resto } from "@/lib/dishes";

export default function Home() {
  const [open, setOpen] = useState<{ id: string; name: string; qr: string } | null>(null);

  async function choose(id: string, name: string) {
    const qr = await QRCode.toDataURL(`${window.location.origin}/plat/${id}`, { width: 600, margin: 2 });
    setOpen({ id, name, qr });
  }

  return (
    <>
      <header>
        <h1>{resto}</h1>
        <p>Voyez votre plat sur votre table avant de commander</p>
        <a href="#menu">Voir le menu</a>
      </header>
      <main id="menu">
        {dishes.map((d) => (
          <article key={d.id}>
            <img src={`/photos/${d.id}.jpg`} alt={d.name} />
            <div>
              <h2>{d.name}</h2>
              <p>{d.desc}</p>
              <strong>{d.price} DH</strong>
              <button onClick={() => choose(d.id, d.name)}>Voir en 3D</button>
            </div>
          </article>
        ))}
      </main>
      <footer>Modeles 3D (CC BY) : {dishes.map((d) => d.credit).join(", ")}</footer>
      {open && (
        <div className="overlay" onClick={() => setOpen(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{open.name}</h2>
            <img src={open.qr} alt="QR code" />
            <p>Scannez avec votre telephone</p>
            <a href={`/plat/${open.id}`}>Deja sur telephone ? Ouvrir ici</a>
            <button onClick={() => setOpen(null)}>Fermer</button>
          </div>
        </div>
      )}
    </>
  );
}
