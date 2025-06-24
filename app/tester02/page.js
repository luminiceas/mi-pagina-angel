"use client";
import Link from "next/link";

export default function Tester02() {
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

  const items = [
    {
      img: "img1.jpg",
      title: "Espejo",
      text: `Quisiera que te mires a través de mis ojos, que los tomes entre tus manos 
      y uses ese gris de su iris para que aprecies la belleza con la que admiro tu mundo. 
      Que aprecies tus virtudes, que notes la cantidad de talentos que te vuelven una 
      persona muy inteligente y valerosa. Me gustaría que hallaras en ellos la belleza 
      que tu existencia refleja en la mía, cómo el naranja de tu cabello parece avivarse 
      y el azul de tus ojos iluminarse cada vez que me los topo.

      En mi mirada están las respuestas a tus dudas, me enamoro a diario de la visión 
      de tu mundo, de poder apreciar cada cosa que haces y me permites hacer a tu lado. 
      Allí los problemas son oportunidades de crecimiento y las discusiones no son 
      posibles rupturas, allí hay paz para ambos. Encuéntrate en mis ojos si estás 
      perdida, siempre te estarán viendo, siempre te estaré viendo.`,
    },
    {
      img: "img2.jpg",
      title: "Letras",
      text: `No te digo que no hay palabra en este mundo que no sea capaz de describir 
      mi cariño porque mi labor está en descubrirlas todas e inventar alguna para poder 
      que la escuches de mis labios y la sientas con cada parte de ti. Sería aceptar la 
      derrota de las letras y como poeta me rehuso a aceptar que no podré tan siquiera 
      describir un amor tan bonito.  “Nosotros” tenemos nuestro propio lenguaje, aunque 
      no sea verbal, creamos nuestro sistema de códigos, uno donde nuestra facultad 
      natural comunicativa se inclina por la dulzura que es tenernos. 

      Donde un “buenos días, amor” significa que disfruté dormir contigo; donde un 
      “nosotros podemos” es una promesa de permanencia; donde un “estamos juntos” 
      significa un te amo. Seguimos creando nuestro propio lenguaje, de ese modo me 
      das herramientas para encontrar una palabra capaz de describir cuánto te amo, 
      con las inmensidades que aquello implica. Quizá pueda usar tu nombre, tal vez 
      pueda unir muchas sílabas o solamente tomar un aspecto de la vida de ambos. 
      Una cosa es segura y es que tu Duque, impulsado por ese amor indescriptible, 
      quiere dedicar eternidades a buscar palabras que puedan describirlo. `,
    },
    {
      img: "img3.jpg",
      title: "Tacto",
      text: `En tus brazos encontré un lugar seguro, allí “encontré la paz que creí 
      que jamás podía sentirse” y me he aferrado con fuerza porque no quiero alejarme 
      de tu calidez. Cada vez que me sostienes olvido que existen malos días, todo el 
      cansancio acumulado se reduce a querer besarte. Olvidé mis noches donde dormir 
      pesaba, porque puedo descansar si lo hago contigo, olvidé que no disfruto el 
      contacto físico porque siempre voy rogando por mantenerte cerca.


      Una cosa que me mantendrá débil será tu tacto, no sólo aquel común donde destacan 
      los besos o, a veces, los abrazos ─pero nunca dejes de dármelos─ sino ese donde hay 
      roces de manos, conexión de miradas, cercanía de los hombros. Te siento cerca incluso 
      cuando no te tengo encima cuando estabas a mi lado en la oficina, cuando al 
      arreglarnos juntos nos movíamos de un lado a otro admirándonos mientras elegíamos 
      las prendas que usaríamos. Tu tacto existe más allá de lo físico, está en tu 
      presencia desde que dejamos de ser dos y nos volvimos tres.`,
    },
  ];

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
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ctext x='0' y='30' font-size='32'%3E%F0%9F%A4%8D%3C/text%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "8px 8px",
        backgroundBlendMode: "soft-light",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          flexGrow: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          {items.map((item, index) => (
            <div key={index} style={{ textAlign: "center", width: "30%" }}>
              <img
                src={`/${item.img}`}
                alt={`imagen ${index + 1}`}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  border: "11px solid #132036",
                  borderRadius: "0",
                }}
              />
              <h3 style={{ color: "#132036", marginTop: "1rem" }}>
                {item.title}
              </h3>
              {item.text.split("\n\n").map((paragraph, i) => (
                <p
                  key={i}
                  style={{
                    color: "#132036",
                    textAlign: "justify",
                    fontSize: "0.9rem",
                    marginBottom: "0.7rem",
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Botón de filme centrado */}
      <div style={{ marginTop: "2rem" }}>
        <Link href="/iii">
          <button
            style={{
              fontSize: "2rem",
              background: "transparent",
              border: "none",
              color: "#e1c699",
              cursor: "pointer",
            }}
            title="Ver video"
          >
            🎞️
          </button>
        </Link>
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
