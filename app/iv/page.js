"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Page() {
  const [stars, setStars] = useState([]);
  const [input, setInput] = useState("");
  const [accesoPermitido, setAccesoPermitido] = useState(false);
  const [respuesta, setRespuesta] = useState("");

  const contraseñaCorrecta = "william";

  const manejarEnvio = () => {
    if (input.toLowerCase() === contraseñaCorrecta) {
      setAccesoPermitido(true);
    } else {
      alert("Contraseña incorrecta 💔");
    }
  };

  const teclas = [
    { numero: "1", letras: ["."] },
    { numero: "2", letras: ["a", "b", "c"] },
    { numero: "3", letras: ["d", "e", "f"] },
    { numero: "4", letras: ["g", "h", "i"] },
    { numero: "5", letras: ["j", "k", "l"] },
    { numero: "6", letras: ["m", "n", "o"] },
    { numero: "7", letras: ["p", "q", "r", "s"] },
    { numero: "8", letras: ["t", "u", "v"] },
    { numero: "9", letras: ["w", "x", "y", "z"] },
  ];

  const [buffer, setBuffer] = useState({ index: 0, time: 0, letra: "" });

  const manejarTecla = (tecla) => {
    const ahora = Date.now();
    if (buffer.letra === tecla.numero && ahora - buffer.time < 1000) {
      const letras = teclas.find(t => t.numero === tecla.numero).letras;
      const nuevaIndex = (buffer.index + 1) % letras.length;
      const nuevoChar = letras[nuevaIndex];
      setInput((prev) => prev.slice(0, -1) + nuevoChar);
      setBuffer({ index: nuevaIndex, time: ahora, letra: tecla.numero });
    } else {
      const nuevoChar = tecla.letras[0];
      setInput((prev) => prev + nuevoChar);
      setBuffer({ index: 0, time: ahora, letra: tecla.numero });
    }
  };

  const borrarUltima = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    const createStars = () => {
      const newStars = Array.from({ length: 10 }).map((_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        delay: 0,
        duration: 3 + Math.random() * 2,
      }));
      setStars((prev) => [...prev, ...newStars]);
    };

    createStars();
    const interval = setInterval(createStars, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setStars((prev) => prev.filter((star) => now - star.id < 5000));
    }, 2000);
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#dee5e7",
        minHeight: "100vh",
        padding: "3rem 1rem",
        fontFamily: "'Playfair Display', serif",
        color: "#132036",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <style>{`
        @keyframes fallStar {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>

      {stars.map(({ id, left, delay, duration }) => (
        <span
          key={id}
          style={{
            position: "absolute",
            top: "-10px",
            left: `${left}%`,
            color: "#607280",
            fontSize: "10px",
            userSelect: "none",
            pointerEvents: "none",
            animation: `fallStar ${duration}s linear ${delay}s forwards`,
          }}
        >
          ★
        </span>
      ))}

      {!accesoPermitido ? (
        <div style={{ textAlign: "center", zIndex: 1 }}>
          <h2 style={{ fontSize: "1rem", marginBottom: "1rem" }}>🔐 Pista: 944455555526</h2>
          <p style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{input}</p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 80px)",
            gap: "0.5rem",
            justifyContent: "center",
          }}>
            {teclas.map((tecla, index) => (
              <button
                key={index}
                onClick={() => manejarTecla(tecla)}
                style={{
                  backgroundColor: "#132036",
                  color: "#dee5e7",
                  border: "none",
                  padding: "1rem",
                  borderRadius: "0.5rem",
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                {tecla.numero}<br /><small>{tecla.letras.join("")}</small>
              </button>
            ))}
          </div>
          <button
            onClick={borrarUltima}
            style={{
              marginTop: "1rem",
              backgroundColor: "#132036",
              color: "#dee5e7",
              border: "none",
              padding: "0.5rem 1rem",
              fontFamily: "'Playfair Display', serif",
              cursor: "pointer",
              borderRadius: "0.3rem",
            }}
          >
            Borrar
          </button>
          <br />
          <button
            onClick={manejarEnvio}
            style={{
              marginTop: "0.5rem",
              padding: "0.5rem 1rem",
              backgroundColor: "#132036",
              color: "#dee5e7",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Playfair Display', serif",
              borderRadius: "0.3rem",
            }}
          >
            Entrar
          </button>
        </div>
      ) : (
        <>
          <h1 style={{ fontSize: "0.9rem", marginBottom: "2rem", zIndex: 1 }}>What if...?</h1>
          <h1 style={{ fontSize: "0.9rem", marginBottom: "2rem", zIndex: 1 }}>
            ¿Qué pasaría si mis manos desean no volver a soltarte?
          </h1>
          <p
            style={{
              fontSize: "1rem",
              maxWidth: "600px",
              textAlign: "center",
              zIndex: 1,
            }}
          >
            Con todos los rodeos que he dado, con mi corazón a mil por el nerviosismo
            y probablemente sonrojado te entrego un anillo...esta vez bajo una promesa
            diferente.
          </p>
          <img
            src="/anillo.jpg"
            alt="Foto decorativa"
            style={{
              width: "200px",
              borderRadius: "0px",
              margin: "2rem 0",
              zIndex: 1,
            }}
          />
          <p
            style={{
              fontSize: "0.7rem",
              maxWidth: "600px",
              textAlign: "justify",
              zIndex: 1,
            }}
          >
            Sé que hemos tenido días difíciles, muchas veces la tensión debido a
          los temas que tenemos pendientes nos han causado días con dolorcitos
          en el pecho. A su vez, reconozco que mayor ha sido nuestro amor, 
          nos repetimos con cariño que ahí seguiremos y es que, mi querida Evoleth, 
          aquí quiero seguir lo que resta de mis días y un poquito más.
          No tengo dudas en mi corazón, no tengo ningún tipo de miedo a querer
          pasar eternidades junto a ti. Nuestras almas han hecho una promesa
          solemne a la luna, por eso quiero sellarla con fuerza, con algo que 
          para ambos sólo marca un nuevo inicio.
          </p>
          <p style={{ fontSize: "0.7rem", maxWidth: "600px", textAlign: "justify", zIndex: 1 }}>
            Mi vida, ¿me darías el placer de pasar esas eternidades que no me canso de
            repetir a tu lado?, ¿Me permitirías darle oficialidad a mi título
            de cuidador de tu corazón?
          </p>
          <p style={{ fontSize: "0.7rem", maxWidth: "600px", textAlign: "justify", zIndex: 1 }}>
            ¿Me regalarías la dicha de casarte conmigo?
          </p>

          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
            <button
              onClick={() => setRespuesta("Te voy a comer a besos")}
              style={{
                backgroundColor: "#132036",
                color: "#dee5e7",
                border: "none",
                padding: "0.5rem 1.5rem",
                fontFamily: "'Playfair Display', serif",
                cursor: "pointer",
                borderRadius: "0.3rem",
                fontSize: "1rem",
              }}
            >
              yes
            </button>
            <button
              onClick={() => setRespuesta("Respuesta incorrecta, estás obligada a aceptar")}
              style={{
                backgroundColor: "#132036",
                color: "#dee5e7",
                border: "none",
                padding: "0.5rem 1.5rem",
                fontFamily: "'Playfair Display', serif",
                cursor: "pointer",
                borderRadius: "0.3rem",
                fontSize: "1rem",
              }}
            >
              no
            </button>
          </div>

          {respuesta && (
            <p style={{ marginTop: "1rem", fontSize: "0.9rem", textAlign: "center" }}>{respuesta}</p>
          )}
        </>
      )}

      <Link href="/" passHref>
        <button
          style={{
            position: "fixed",
            bottom: "1.5rem",
            right: "1.5rem",
            backgroundColor: "transparent",
            border: "none",
            color: "#132036",
            fontSize: "2rem",
            cursor: "pointer",
            transition: "opacity 0.3s",
            zIndex: 10,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          aria-label="Volver"
        >
          ★
        </button>
      </Link>
    </div>
  );
}
