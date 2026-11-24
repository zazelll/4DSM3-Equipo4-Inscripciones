// Consume el servicio alumnos (lo publica el Equipo 5).
// Autor: Solís Arteaga Thamara
// Autor: Victoria Barrón Jade Zoé

const URL_ALUMNOS = "https://servicios-proyecto-ed.vercel.app/api/v1/alumnos";


async function leerAlumnos() {
  const respuesta = await fetch(URL_ALUMNOS);
  if (respuesta.ok === false) {
    throw new Error("El servicio de alumnos respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();

  const mapa = new Map();
  for (let i = 0; i < json.datos.length; i++) {
    mapa.set(String(json.datos[i].matricula), json.datos[i]);
  }
  return { total: json.total, mapa: mapa };
}

async function buscarAlumno(matricula) {
  const respuesta = await fetch(URL_ALUMNOS + "/" + matricula);
  if (respuesta.status === 404) {
    return null;
  }
  if (respuesta.ok === false) {
    throw new Error("El servicio de alumnos respondió con estado " + respuesta.status);
  }
  return await respuesta.json();
}

async function obtenerAlumno(mapa, matricula) {
  let alumno = mapa.get(matricula);
  if (alumno === undefined) {
    alumno = await buscarAlumno(matricula);
    if (alumno !== null) {
      mapa.set(matricula, alumno);
    }
  }
  return alumno;
}

module.exports = { URL_ALUMNOS, leerAlumnos, buscarAlumno, obtenerAlumno };


if (require.main === module) {
  async function demo() {
    try {
      const r = await leerAlumnos();
      console.log("Alumnos recibidos:", r.total);
      const clave = process.argv[2] || Array.from(r.mapa.keys())[0];
      console.log("Matrícula buscada:", clave);
      console.log("Alumno:", r.mapa.get(clave) || "No encontrado");
    } catch (error) {
      console.error("Error al leer el servicio:", error.message);
    }
  }
  demo();
}
