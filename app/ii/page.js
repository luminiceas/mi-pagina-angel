"use client";
import Image from "next/image";
import Link from "next/link";

export default function II() {
  const boxStyle = {
    border: "1px solid #132036",
    color: "#132036",
    padding: "1.2rem",
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.1rem",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  };

  const imageBoxStyle = {
    width: "100%",
    height: "auto",
    objectFit: "cover",
    border: "1px solid #132036",
  };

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

  return (
    <div
      style={{
        backgroundColor: "#dee5e7",
        minHeight: "100vh",
        padding: "2rem 1rem",
        fontFamily: "'Playfair Display', serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.5rem",
        position: "relative",
      }}
    >
      {/* Recuadro 1: Texto centrado */}
      <div style={{ ...boxStyle, width: "475px" }}>
        Seis meses a tu lado
      </div>

      {/* Fila 1: Dos imágenes */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          width: "510px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ flex: 1 }}>
          <img src="/foto1.jpg" alt="foto1" style={imageBoxStyle} />
        </div>
        <div style={{ flex: 1 }}>
          <img src="/foto2.jpg" alt="foto2" style={imageBoxStyle} />
        </div>
      </div>

      {/* Fila 2: Dos imágenes */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          width: "510px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ flex: 1 }}>
          <img src="/foto3.jpg" alt="foto3" style={imageBoxStyle} />
        </div>
        <div style={{ flex: 1 }}>
          <img src="/foto4.jpg" alt="foto4" style={imageBoxStyle} />
        </div>
      </div>

      {/* Fila 3: Dos imágenes */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          width: "510px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ flex: 1 }}>
          <img src="/foto5.jpg" alt="foto5" style={imageBoxStyle} />
        </div>
        <div style={{ flex: 1 }}>
          <img src="/foto6.jpg" alt="foto6" style={imageBoxStyle} />
        </div>
      </div>

      {/* Recuadro final: imagen completa */}
      <div style={{ width: "510px" }}>
        <img src="/foto7.jpg" alt="foto final" style={imageBoxStyle} />
      </div>

      {/* Botones finales */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginTop: "2rem",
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
