"use client";

import Image from "next/image";
import Link from "next/link";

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

  return (
    <div
      style={{
        backgroundColor: "#dee5e7",
        minHeight: "100vh",
        padding: "3rem 1rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Playfair Display', serif",
        color: "#132036",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "900px",
          borderRadius: "0px",
          backgroundColor: "#fff",
          boxShadow: "0 4px 20px rgba(19, 32, 54, 0.15)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            height: "150px",
            width: "100%",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Image
            src="/eudaimonia.jpg"
            alt="Header"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: "100px",
            left: "20px",
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            border: "4px solid white",
            overflow: "hidden",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            backgroundColor: "#ccc",
            zIndex: 10,
          }}
        >
          <Image
            src="/tu-foto3.jpg"
            alt="Foto de perfil"
            width={100}
            height={100}
            style={{ objectFit: "cover" }}
          />
        </div>

          <div
          style={{
          display: "flex",
          padding: "20px",
          gap: "50px",
          alignItems: "center",
          minHeight: "270px", // puedes ajustar esta altura según lo que necesites
             }}
            >
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: "2rem", margin: 1, }}>Hansen</h1>
            <p style={{ color: "#a3d2f2", fontSize: "1.1rem", margin: 0 }}>
              @luminiceas
            </p>
            <p style={{ color: "#607280", fontSize: "0.85rem" }}>
              Reflejos de mi amor.
            </p>
            <p style={{ textAlign: "justify", fontSize: "0.9rem", marginTop: "1rem" }}>
             Quiero hacer cualquier lugar a tu lado un lugar seguro, quiero darle a 
             tu corazón la calidez que sólo mis manos saben darle. Aquí, donde lo 
             tengo guardado, yace el cariño inmenso que mi cuerpo puede entregarle. 
             Deseo con fervor seguir perteneciendo a esos espacios que me has dado y 
             curar las heridas de los que todavía te cuesta entregar ─aunque me lo 
             entregas todo incluso con miedo─, permíteme cuidarte, permíteme hacer 
             de tu vida lo que mereces.            
             </p>
             <p style={{ textAlign: "justify", fontSize: "0.9rem", marginTop: "1rem" }}>
             Sigue a tu curiosidad, encuentra la fecha correcta y dale a mi calidez
             la oportunidad de confesarse.            
             </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "8px",
              flex: 1,
            }}
          >
            <Image src="/revista1.jpg" alt="Foto 1" width={100} height={100} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
            <Image src="/revista2.jpg" alt="Foto 2" width={100} height={100} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
            <Image src="/revista3.jpg" alt="Foto 3" width={100} height={100} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
            <Image src="/revista4.jpg" alt="Foto 4" width={100} height={100} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
          </div>
        </div>

        <div
          style={{
            marginTop: "auto",
            padding: "10px",
            display: "flex",
            gap: "12px",
            backgroundColor: "#132036",
          }}
        >
          <div
            style={{
              flex: 2,
              background: "linear-gradient(90deg, #3a5d8f, #567bb9)",
              borderRadius: "10px",
              color: "white",
              fontWeight: "300",
              fontSize: "1rem",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "12px 0",
            }}
          >
            Follow
          </div>
          <div
            style={{
              flex: 2,
              background: "linear-gradient(90deg, #3a5d8f, #567bb9)",
              borderRadius: "10px",
              color: "white",
              fontWeight: "300",
              fontSize: "1rem",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "12px 0",
            }}
          >
            Message
          </div>
          <div
            style={{
              flex: 1,
              background: "linear-gradient(90deg, #567bb9, #3a5d8f)",
              borderRadius: "15px",
              color: "white",
              fontWeight: "300",
              fontSize: "1rem",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "12px 0",
            }}
          >
            Edit
          </div>
        </div>
      </div>
<div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    marginTop: "2.5rem",
    maxWidth: "900px",
    width: "100%",
  }}
>
  {/* Parte de dos recuadros */}
  <div
    style={{
      display: "flex",
      gap: "1rem",
      width: "100%",
    }}
  >
    {/* Recuadro 1 */}
    <div
      style={{
        flex: 1,
        display: "flex",
        border: "2px solid #132036",
        borderRadius: "0px",
        overflow: "hidden",
        height: "160px",
      }}
    >
      <div style={{ flex: 1.2, position: "relative" }}>
        <Image
          src="/tu-foto8.jpg"
          alt="Imagen cuadro 1"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          flex: 0.8,
          backgroundColor: "#f3f6f8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          fontStyle: "italic",
          fontSize: "0.9rem",
        }}
      >
        texto cuadro 1
      </div>
    </div>

    {/* Recuadro 2 */}
    <div
      style={{
        flex: 1,
        display: "flex",
        border: "2px solid #132036",
        borderRadius: "0px",
        overflow: "hidden",
        height: "160px",
      }} 

    >
      <div style={{ flex: 1.2, position: "relative" }}>
        <Image
          src="/tu-foto9.jpg"
          alt="Imagen cuadro 2"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          flex: 0.8,
          backgroundColor: "#f3f6f8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          fontStyle: "italic",
          fontSize: "0.9rem",
        }}
      >
        texto cuadro 2
      </div>
    </div>
  </div>

  {/* Recuadro grande con imagen */}
  <div
    style={{
      width: "100%",
      height: "100px",
      borderRadius: "0px",
      overflow: "hidden",
      position: "relative",
      border: "2px solid #132036",
    }}
  >
    <Image
      src="/tu-foto10.jpg"
      alt="Imagen completa"
      fill
      style={{ objectFit: "cover" }}
    />
    <div
      style={{
        position: "absolute",
        top: "10px",
        width: "100%",
        textAlign: "center",
        color: "white",
        fontSize: "1.1rem",
        fontWeight: "600",
        textShadow: "0 0 6px rgba(0,0,0,0.6)",
        pointerEvents: "none",
      }}
    >
     
       </div>
        </div>
       </div>
       
       <Link href="/iv">
  <button
    style={{
      marginTop: "1.5rem",
      backgroundColor: "transparent",
      border: "1px solid #a3d2f2",
      color: "#3a5d8f",
      fontSize: "0.85rem",
      padding: "4px 10px",
      borderRadius: "8px",
      cursor: "pointer",
      fontFamily: "'Courier New', Courier, monospace",
      transition: "opacity 0.3s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
  >
    23/06/25
  </button>
</Link>

       
      {/* Botones inferiores */}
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
