import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {

  // Arreglo de objetos
  const temas = [
    {
      titulo: "Carbohidratos",
      descripcion:
        "Son la principal fuente de energía del cuerpo. Se encuentran en alimentos como arroz, pan, pasta, frutas y cereales."
    },
    {
      titulo: "Proteínas",
      descripcion:
        "Ayudan al crecimiento y reparación de tejidos. Se encuentran en carnes, huevos, pescado, leche y legumbres."
    },
    {
      titulo: "Vitaminas",
      descripcion:
        "Participan en numerosos procesos del organismo. Las frutas y verduras son excelentes fuentes de vitaminas."
    },
    {
      titulo: "Hidratación",
      descripcion:
        "El agua es indispensable para el correcto funcionamiento del cuerpo y el transporte de nutrientes."
    },
    {
      titulo: "Ejercicio",
      descripcion:
        "Complementa una buena alimentación, fortalece el cuerpo y ayuda a mantener una vida saludable."
    }
  ];

  // Uso obligatorio de ciclo FOR tradicional
  let cantidadTemas = 0;

  for (let i = 0; i < temas.length; i++) {
    cantidadTemas++;
  }

  return (
    <>
      <Navbar />

      <Hero />

      <section className="info">
        <h2>Conceptos Fundamentales</h2>

        <p className="contador">
          Total de temas disponibles: {cantidadTemas}
        </p>

        <div className="cards-container">
          {temas.map((tema, index) => (
            <Card
              key={index}
              titulo={tema.titulo}
              descripcion={tema.descripcion}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default App;