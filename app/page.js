"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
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
    <main
      style={{
        backgroundColor: "#dee5e7",
        color: "#132036",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        fontFamily: "'Playfair Display', serif",
        overflow: "hidden",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ fontSize: "2rem", marginBottom: "2rem" }}
      >
        Mi corazón se entrega a ti
      </motion.h1>

<Link href="/page04">
  <button
    style={{
      fontSize: "1.5rem",
      color: "#607280", // tono que tú querías
      background: "transparent",
      border: "none",
      cursor: "pointer",
      marginBottom: "1.5rem",
      alignSelf: "center",
    }}
  >
    ✶
  </button>
</Link>

       <motion.div
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5, duration: 1 }}
  style={{
    display: "flex",
    width: "305px",
    border: "1px solid #132036",
    borderRadius: "5px",
    overflow: "hidden",
    marginBottom: "3rem",
    fontFamily: "'Courier New', monospace",
    fontSize: "0.7rem",
  }}
>
  <a
    href="https://i.pinimg.com/736x/e4/ad/cd/e4adcd532848d7153a973b694a461e40.jpg"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      flex: 1,
      borderRight: "1px solid #132036",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f4f7fa",
      padding: "0.4rem",
      textDecoration: "none",
      color: "#132036",
      cursor: "pointer",
      userSelect: "none",
    }}
  >
    (🤍)
  </a>

  <a
    href="https://i.pinimg.com/736x/de/b3/91/deb391fafba465f2681321fafdf9e503.jpg"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      flex: 3,
      borderRight: "1px solid #132036",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f4f7fa",
      padding: "0.4rem",
      textDecoration: "none",
      color: "#132036",
      cursor: "pointer",
      userSelect: "none",
    }}
  >
    Amores
  </a>

  <a
    href="https://open.spotify.com/track/4smkJW6uzoHxGReZqqwHS5?si=d0991835f4874353"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      flex: 3,
      borderRight: "1px solid #132036",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f4f7fa",
      padding: "0.4rem",
      textDecoration: "none",
      color: "#132036",
      cursor: "pointer",
      userSelect: "none",
    }}
  >
    Distancia
  </a>

  <div
    style={{
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f4f7fa",
      padding: "0.4rem",
    }}
  >
    <Image
      src="/dots.jpg"
      alt="puntos decorativos"
      width={20}
      height={20}
      style={{ objectFit: "contain" }}
    />
  </div>
</motion.div>


      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1.5 }}
      >
        <Image
          src="/beginning.jpg"
          alt="Imagen de Han"
          width={300}
          height={300}
          style={{
            borderRadius: "0rem",
            objectFit: "cover",
            marginBottom: "1.5rem",
          }}
        />
      </motion.div>

       <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 2, duration: 1 }}
  style={{
    border: "1px solid #132036",
    backgroundColor: "#f8f9fa",
    width: "90%",
    maxWidth: "400px",
    marginTop: "2rem",
    marginBottom: "2rem",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  }}
>
  {/* Título arriba */}
  <div
    style={{
      width: "100%",
      backgroundColor: "#dee5e7",
      fontFamily: "'Playfair Display', serif",
      fontSize: "1rem",
      fontWeight: "regular",
      color: "#132036",
      textAlign: "center",
      padding: "1rem",
      borderBottom: "1px solid #132036",
    }}
  >
    Belleza y dulzura
  </div>

  {/* Imagen abajo */}
  <div style={{ width: "100%", height: "200px", position: "relative" }}>
    <Image
      src="/the beginning 1.jpg"
      alt="Imagen de dulzura"
      fill
      style={{ objectFit: "cover" }}
    />
  </div>
</motion.div>
       
       <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 2.5, duration: 1 }}
  style={{
    border: "1px solid #132036",
    backgroundColor: "#f8f9fa",
    width: "90%",
    maxWidth: "400px",
    marginBottom: "2rem",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  }}
>
  <div style={{ width: "100%", height: "150px", position: "relative" }}>
    <Image
      src="/the beginning 2.jpg"
      alt="Segunda imagen"
      fill
      style={{ objectFit: "cover" }}
    />
  </div>
</motion.div>



      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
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
      </motion.div>
    </main>
  );
}
