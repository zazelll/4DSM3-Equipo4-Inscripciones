// Lectura del servicio resultados_practicas -> diccionario (Map) por matrícula.
// Autor: Victoria Barrón Jade Zoé

const BASE = "https://servicios-proyecto-ed.vercel.app/api/v1";

async function leerResultados() {
  const resp = await fetch(`${BASE}/resultados_practicas`);
  if (!resp.ok) throw new Error(`El servicio respondió con estado ${resp.status}`);
  const json = await resp.json();

  // Diccionario: matrícula -> registro
  const mapa = new Map();
  for (const r of json.datos) {
    mapa.set(String(r.matricula), r);
  }
  return { total: json.total, mapa };
}

module.exports = { BASE, leerResultados };

// Si se ejecuta directo (node servicio.js [matricula]) hace la Actividad 1
if (require.main === module) {
  (async () => {
    try {
      const { total, mapa } = await leerResultados();
      console.log("Registros recibidos:", total);
      const clave = process.argv[2] || mapa.keys().next().value;
      console.log("Matrícula buscada:", clave);
      console.log("Registro:", mapa.get(clave) ?? "No encontrado");
    } catch (e) {
      console.error("Error al leer el servicio:", e.message);
    }
  })();
}