// Arma la inscripción con el formato que pide el servicio inscritos_practicas.
// Autor: ESCRIBE AQUÍ TU NOMBRE

// Cada práctica tiene siempre el mismo laboratorio y la misma fecha
// (sacado de los datos de ejemplo del profesor; conviene confirmarlo)
const PRACTICAS = {
  "PR-01": { laboratorio: "LAB-PROG",   fecha: "2026-11-17" },
  "PR-02": { laboratorio: "LAB-ELEC",   fecha: "2026-11-18" },
  "PR-03": { laboratorio: "LAB-QUIM",   fecha: "2026-11-23" },
  "PR-04": { laboratorio: "TALLER-MEC", fecha: "2026-11-24" },
  "PR-05": { laboratorio: "LAB-QUIM",   fecha: "2026-11-19" }
};

function existePractica(practicaId) {
  return PRACTICAS[practicaId] !== undefined;
}

// El folio es la clave: INS-matrícula-práctica (así un alumno puede tener varias)
function armarInscripcion(alumno, practicaId) {
  const practica = PRACTICAS[practicaId];
  return {
    folio_inscripcion: "INS-" + alumno.matricula + "-" + practicaId,
    matricula: alumno.matricula,
    nombre: alumno.nombre,
    grupo: alumno.grupo,
    practica_id: practicaId,
    laboratorio: practica.laboratorio,
    fecha: practica.fecha
  };
}

module.exports = { PRACTICAS, existePractica, armarInscripcion };
