import foto1 from "../assets/foto1.jpeg";
import foto2 from "../assets/foto2.jpeg";
import foto3 from "../assets/foto3.jpeg";

const integrantes = [
  {
    id: 1,
    nombre: "Jorge Angel Navarro Ramirez",
    foto: foto1,
    biografia:
      "Estudiante y parte del equipo de desarrollo de WonderFilms. Le interesa el desarrollo web y el cine, y participó en la estructura y funcionamiento del proyecto.",
  },
  {
    id: 2,
    nombre: "Danalia Alcantar Elias",
    foto: foto2,
    biografia:
      "Integrante del equipo de WonderFilms con interés en el diseño y la experiencia de usuario, enfocada en que la aplicación sea visualmente clara y fácil de navegar.",
  },
  {
    id: 3,
    nombre: "Camila Sofia Hernandez Olivas",
    foto: foto3,
    biografia:
      "Integrante del equipo de desarrollo de WonderFilms, enfocada en el trabajo colaborativo, la presentación de información y la mejora continua de la interfaz.",
  },
];

const AboutPage = () => {
  return (
    <div className="about">
      <h1>¿Quiénes somos?</h1>

      <section>
        <h2>Equipo de desarrollo</h2>
        {integrantes.map((persona) => (
          <div key={persona.id}>
            <img
              src={persona.foto}
              alt={`Foto de ${persona.nombre}`}
              style={{
                width: "160px",
                height: "160px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
            <h3>{persona.nombre}</h3>
            <p>{persona.biografia}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Objetivo principal del proyecto</h2>
        <p>
          El objetivo principal de WonderFilms es ofrecer una aplicación web
          sencilla y visual para explorar películas y consultar su información de
          manera rápida y organizada.
        </p>
      </section>

      <section>
        <h2>Justificación de la API utilizada</h2>
        <p>
          Elegimos esta API porque nos proporciona información completa y
          actualizada de películas (como títulos, descripciones e imágenes) de
          manera accesible para mostrarla en nuestra interfaz web.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;