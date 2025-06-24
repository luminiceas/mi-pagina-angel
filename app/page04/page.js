"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Page04() {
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
        backgroundColor: "#f8f9fa",
        color: "#132036",
        minHeight: "100vh",
        padding: "2rem",
        fontFamily: "'Playfair Display', serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "start",
        position: "relative",
      }}
    >
      {/* Texto entre paréntesis */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ fontSize: "0.9rem", marginBottom: "1.5rem", textAlign: "center" }}
      >
        (  Martes 18 de Marzo, 2025  )
      </motion.p>

      {/* Recuadro con 3 imágenes horizontales */}
      <div
        style={{
          display: "flex",
          gap: "0rem",
          marginBottom: "2rem",
        }}
      >
        {["/foto1.jpg", "/foto2.jpg", "/foto.jpg"].map((src, index) => (
          <div
            key={index}
            style={{ width: "200px", height: "200px", position: "relative" }}
          >
            <Image
              src={src}
              alt={`Foto ${index + 1}`}
              fill
              style={{ objectFit: "cover", borderRadius: "0px" }}
            />
          </div>
        ))}
      </div>

      {/* Sección tipo periódico */}
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        <div>
          <p style={{ fontSize: "0.9rem", marginBottom: "1.5rem", textAlign: "center" }}>
           Escritos de un futuro lejano.
          </p>
          <div style={{ width: "100%", height: "150px", position: "relative" }}>
            <Image
              src="/foto4.jpg"
              alt="Foto destacada"
              fill
              style={{ objectFit: "cover", borderRadius: "0px" }}
            />
          </div>
        </div>

        <div style={{ fontSize: "0.7rem", lineHeight: "1.6", textAlign: "justify" }}>
          ¿No te pasa que hay detalles pequeños que te aseguran a diario que no 
          quieres a otra persona en tu vida? Ayer fue una 
          de  <span style={{ color: "#607280" }}>esas mañanas</span> verte descansar y hacerte un ovillo de manera 
          instintiva cuando sentiste las sábanas; cuando acaricié tu 
          cabello, buscabas mi toque como si de manera inconsciente 
          supieras que era yo; tu rostro relajándose por la suavidad de las telas
          a tu alrededor formó una imagen que desconozco cuánto tiempo contemplé.
          Las sábanas estaban llenas de mi aroma a propósito, sé que te relaja 
          tanto como el tuyo conmigo, por eso cuidé con detalle que, 
          aunque fuese por unos escasos minutos, estuvieras cómoda en 
          la cama que dudaste tocar por un momento. De esas
          <span style={{ color: "#607280" }}> situaciones</span> surge esa 
          confianza y esa afirmación que se repite con fuerza a diario: 
          quiero seguir aquí, 
          quiero que siga siendo ella, <span style={{ color: "#607280" }}>          definitivamente lo vale todo. 
         </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr",
            gap: "0.9rem",
          }}
        >
          <div style={{ fontSize: "0.6rem", textAlign: "justify" }}>
           Ese escrito de arriba pertenece al día en el que todo esto nació,
           son "cartas" que pienso entregarte en algún momento, mucho más adelante.
           Te daría los detalles de ese regalo pero todavía falta un tiempo para que
           te lo pueda entregar, sé paciente. Sé que te gustará en cuanto lo veas.

          </div>
          <div style={{ fontSize: "0.6rem", textAlign: "justify" }}>
           Como te decía, ese día de marzo me dediqué a crear este lugar ─o al menos 
           a comenzar a planearlo─ porque quería que fuese una página que yo hiciera
           desde cero. Es por eso que quiero entregártelo, así puedes ir tomando las
           pistas que necesites para lo que realmente deseo lograr con todo esto.
          </div>
          <div style={{ width: "100%", aspectRatio: "1 / 1", position: "relative" }}>
            <Image src="/foto5.jpg" alt="Foto 5" fill style={{ objectFit: "cover", borderRadius: "0px" }} />
          </div>
          <div style={{ width: "100%", aspectRatio: "1 / 1", position: "relative" }}>
            <Image src="/foto6.jpg" alt="Foto 6" fill style={{ objectFit: "cover", borderRadius: "0px" }} />
          </div>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <div style={{ width: "100%", height: "75px", position: "relative" }}>
            <Image
              src="/foto0.jpg"
              alt="Foto final"
              fill
              style={{ objectFit: "cover", borderRadius: "0px" }}
            />
          </div>
        </div>
      </div>

      {/* Botones de navegación */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        style={{
          display: "flex",
          gap: "1rem",
          marginTop: "2.5rem",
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

      {/* Estrella inferior derecha */}
      <Link href="/">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            fontSize: "1.5rem",
            color: "#132036",
            cursor: "pointer",
          }}
        >
          ★
        </motion.div>
      </Link>
    </main>
  );
}
