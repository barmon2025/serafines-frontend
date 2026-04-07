import React from 'react';
import './Resultados.css';

function Resultados({ datos }) {
  if (!datos || datos.length === 0) {
    return <p className="mensaje-vacio">No hay resultados para mostrar.</p>;
  }

  return (
    <div className="tabla-contenedor">
      <table className="tabla-resultados">
        <thead>
          <tr>
            <th>🧱 Nombre</th>
            <th>💰 Email</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((user, index) => (
            <tr key={index}>
              <td>{user.nombre}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Resultados;