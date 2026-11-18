// Lee el servicio resultados_practicas y lo guarda en un diccionario (Map).
// Autor: Solís Arteaga Thamara 

const BASE = "https://servicios-proyecto-ed.vercel.app/api/v1";

async function leerResultados() {
  const respuesta = await fetch(BASE + "/resultados_practicas");
  if (respuesta.ok === false) {
    throw new Error("El servicio respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();

  const mapa = new Map(); 
  for (let i = 0; i < json.datos.length; i++) {
    const registro = json.datos[i];
    mapa.set(String(registro.matricula), registro); 
  }
  return { total: json.total, mapa: mapa };
}

module.exports = { BASE, leerResultados };

if (require.main === module) {
  async function actividad1() {
    try {
      const resultado = await leerResultados();
      console.log("Registros recibidos:", resultado.total);

   
      let clave = process.argv[2];
      if (clave === undefined) {
        clave = Array.from(resultado.mapa.keys())[0];
      }
      console.log("Matrícula buscada:", clave);

      const registro = resultado.mapa.get(clave);
      if (registro === undefined) {
        console.log("Registro: No encontrado");
      } else {
        console.log("Registro:", registro);
      }
    } catch (error) {
      console.error("Error al leer el servicio:", error.message);
    }
  }
  actividad1();
}