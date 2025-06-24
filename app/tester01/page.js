"use client";
import Link from "next/link";

export default function Tester01() {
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
        padding: "2rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        flexDirection: "column",
      }}
    >
      {/* Recuadro principal con fondo de flores azul claro */}
      <div
        style={{
          backgroundColor: "#132036",
          backgroundImage: "url('/flores-fondo1.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
          color: "white",
          width: "480px",
          padding: "1.5rem",
          borderRadius: "0px",
          textAlign: "center",
        }}
      >
        <h2>Mitad de un año</h2>
        <img
          src="/florecita.png"
          alt="florecita"
          style={{ width: "100%", height: "auto", marginTop: "1rem" }}
        />
        <p style={{ textAlign: "justify", marginTop: "1rem" }}>
          El pasado diecinueve pudiste apreciar una parte de lo que he preparado, 
          la emoción que siento al saber que pasamos otro mes juntos supera lo que 
          podría explicarte ahora. Estoy agradecido, muy agradecido porque tú eres 
          el lugar donde mis sentimientos, donde mi amor descansa y todo lo que doy 
          o entrego ha sido creado de tu mano. Me conmueve recordar los meses de mi 
          regreso, los meses donde la timidez de nuestros contacto reinaba y vernos 
          ahora incapaces de vivir separados del otro. 
          convallis in quis felis.
        </p>
        <p style={{ textAlign: "justify", marginTop: "1rem" }}>
          Son seis meses, amor mío, seis meses en los que nunca he dejado de elegirte. 
          Despertar contigo a mi lado, descansar juntos y besarnos al irnos a dormir 
          es una rutina que llena mi pecho, le da la tranquilidad a mi vida que siempre 
          necesité. Este espacio es para agradecerte, porque pese a corregirte cuando 
          eres tú quien muestra gratitud por cosas mínimas igual podemos darnos un 
          espacio para apreciar seguir en la presencia del otro. 
          
        </p>
        <p style={{ textAlign: "justify", marginTop: "1rem" }}>
         Amarnos es una elección bellísima, más que destino ─pese a que estamos 
         convencidos de que somos destinados─ nuestro amor se ha construído sobre 
         la confianza, el valor de vernos y repetirnos: “esta es la persona con la 
         que quiero pasar el resto de mis días”, “esta es la persona a la que le deseo
         regalar mi tiempo”, “esta es la persona a la que amo”. Estamos juntos porque 
         lo deseamos, porque se siente lindo estar aquí y, sobre todo, es seguro. 
        </p>
        <img
          src="/tester 01.png"
          alt="florecita"
          style={{ width: "100%", height: "auto", marginTop: "1rem" }}
        />
         <p style={{ textAlign: "center", marginTop: "1rem" }}>
          H.
         </p>
      </div>

      {/* Recuadro delgado con degradado y enlace actualizado a /ii */}
      <Link href="/ii" style={{ textDecoration: "none", marginTop: "1rem" }}>
        <div
          style={{
            background: "linear-gradient(90deg, #1e2a38, #274158, #1e2a38)",
            color: "white",
            width: "510px",
            padding: "0.6rem",
            textAlign: "center",
            fontSize: "1.1rem",
            fontFamily: "'Playfair Display', serif",
            cursor: "pointer",
            transition: "opacity 0.3s",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          ★ 𝐷𝑒 𝑚𝑖 𝒗𝒊𝒅𝒂
        </div>
      </Link>

      {/* Links: amarte, alma, eudaimonia */}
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

      {/* Botón volver como estrella abajo a la derecha */}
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
