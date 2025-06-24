"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Tester03() {
  const linkButtonStyle = {
    backgroundColor: "transparent",
    border: "none",
    color: "#132036",
    fontFamily: "'Playfair Display', serif",
    fontSize: "1rem",
    cursor: "pointer",
    padding: "0.5rem 1rem",
    transition: "opacity 0.3s",
  };

  // Estado para almacenar las estrellas con posiciones aleatorias
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Crear 30 estrellas con posiciones y tiempos aleatorios
    const newStars = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // porcentaje de left
      delay: Math.random() * 5, // segundos para retrasar la caída
      duration: 3 + Math.random() * 2, // duración entre 3 y 5 seg
    }));
    setStars(newStars);
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#dee5e7",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Playfair Display', serif",
        color: "#132036",
        padding: "2rem",
        flexDirection: "column",
        gap: "1rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Estrellas cayendo */}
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

      <style>{`
        @keyframes fallStar {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh);
            opacity: 0;
          }
        }
      `}</style>

      <div
        style={{
          width: "450px",
          backgroundColor: "#fff",
          boxShadow: "0 4px 20px rgba(19, 32, 54, 0.15)",
          borderRadius: "15px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "1rem",
          zIndex: 1,
        }}
      >
       <iframe
  width="100%"
  height="450"
  src="https://www.youtube.com/embed/Y8j1XxxvpfI?si=kQpf-wXAMcf9PW6T"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
  style={{
    borderRadius: "12px",
    marginBottom: "1rem"
  }}
></iframe>
        <h2
          style={{
            color: "#132036", // azul oscuro
            fontStyle: "italic",
            margin: "1rem 0 0 0",
            fontWeight: "normal",
          }}
        >
          𝑴𝒊 𝒊𝒏𝒎𝒆𝒏𝒔𝒊𝒅𝒂𝒅
        </h2>
        <p
          style={{
            color: "#607280",
            fontSize: "0.9rem",
            textAlign: "center",
            marginTop: "0.3rem",
            lineHeight: "1.3rem",
          }}
        >
          Mis ojos vieron en los tuyos las constelaciones a las que en algún momento perteneciste
        </p>
      </div>

      {/* Botones finales */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginTop: "2rem",
          zIndex: 1,
        }}
      >
        <Link href="/tester01">
          <button
            style={linkButtonStyle}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            amarte
          </button>
        </Link>
        <Link href="/tester02">
          <button
            style={linkButtonStyle}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            alma
          </button>
        </Link>
        <Link href="/tester03">
          <button
            style={linkButtonStyle}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            eudaimonia
          </button>
        </Link>
      </div>

      {/* Botón volver con estrella */}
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
            zIndex: 2,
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
