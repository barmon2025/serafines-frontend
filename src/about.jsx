import React, { useState } from 'react';
import Resultados from './Resultados'; // Ajusta la ruta si está en otra carpeta
import './App.css';

function About() {
  const [datos, setDatos] = useState([]);

  const buscarDatos = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/usersdb/_id'); // Tu backend
      const resultados = await response.json();
      setDatos(resultados);
    } catch (error) {
      alert('Error al cargar datos');
    }
  };

  return (
    <div className="contenedor">
      <h1>🔎 Buscador de Materiales Importados</h1>
      <button onClick={buscarDatos}>Consultar Requerimiento 1</button>
      <Resultados datos={datos} />
    </div>
  );
}

export default About;