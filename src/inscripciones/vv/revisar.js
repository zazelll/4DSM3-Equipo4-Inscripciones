// Revisión rápida de lo que pidió el reporte 
// NO es parte del proyecto déjalo fuera de la carpeta
// Uso:  node src\inscripciones\vv\revisar.js src\inscripciones   

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const carpeta = process.argv[2] || ".";
let fallos = 0;

function resultado(ok, texto) {
  if (ok) {
    console.log("✔ " + texto);
  } else {
    console.log("✘ " + texto);
    fallos = fallos + 1;
  }
}

function leer(nombre) {
  const ruta = path.join(carpeta, nombre);
  if (fs.existsSync(ruta) === false) {
    return "";
  }
  return fs.readFileSync(ruta, "utf8");
}

const archivos = fs.readdirSync(carpeta).filter(function (n) { return n.endsWith(".js"); });
console.log("Revisando " + archivos.length + " archivos .js en: " + path.resolve(carpeta) + "\n");

// 1) Sintaxis
let conError = [];
for (let i = 0; i < archivos.length; i++) {
  try {
    execFileSync(process.execPath, ["--check", path.join(carpeta, archivos[i])], { stdio: "ignore" });
  } catch (e) {
    conError.push(archivos[i]);
  }
}
resultado(conError.length === 0, "Sintaxis: todos los archivos compilan" + (conError.length ? " (fallan: " + conError.join(", ") + ")" : ""));

// 2) Catch vacíos (el aviso de calidad del reporte)
let vacios = [];
for (let i = 0; i < archivos.length; i++) {
  const texto = leer(archivos[i]);
  const regex = /catch\s*\(\s*\w*\s*\)\s*\{\s*(?:\/\/[^\n]*\s*)*\}/g;
  let m;
  while ((m = regex.exec(texto)) !== null) {
    const linea = texto.slice(0, m.index).split("\n").length;
    vacios.push(archivos[i] + ":" + linea);
  }
}
resultado(vacios.length === 0, "Ningún catch vacío" + (vacios.length ? " (hay en: " + vacios.join(", ") + ")" : ""));

// 3) Autor en cada archivo, con el formato  // Autor: Nombre Apellido
let sinAutor = archivos.filter(function (n) { return /^\/\/ Autor: \S/m.test(leer(n)) === false; });
resultado(sinAutor.length === 0, "Cada archivo tiene «// Autor: Nombre»" + (sinAutor.length ? " (faltan: " + sinAutor.join(", ") + ")" : ""));

// 4) RN-C14: nada escribe directo en los recursos (solo solicitudes.js hace POST)
let escriben = [];
const todos = archivos.concat(["index.html"]);
for (let i = 0; i < todos.length; i++) {
  const texto = leer(todos[i]);
  const hayMetodo = /method:\s*"(POST|PUT|DELETE)"/.test(texto);
  if ((hayMetodo && todos[i] !== "solicitudes.js") || texto.includes("publicarInscripcion")) {
    escriben.push(todos[i]);
  }
}
resultado(escriben.length === 0, "RN-C14: solo solicitudes.js escribe (POST /solicitudes)" + (escriben.length ? " (escriben directo: " + escriben.join(", ") + ")" : ""));

// 5) Las solicitudes «deshecho» no cuentan
resultado(leer("solicitudes.js").includes('"DESHECHO"'), "solicitudes.js ignora las solicitudes con estado «deshecho»");

// 6) RN-C06 explícito al inscribir, en el menú y en la página
resultado(/tieneAdeudo\(adeudos/.test(leer("menu.js")), "menu.js revisa el adeudo con tieneAdeudo(...) al atender");
resultado(/tieneAdeudo\(adeudos/.test(leer("index.html")), "index.html revisa el adeudo con tieneAdeudo(...) al atender");

// 7) package.json
let paquete = {};
try { paquete = JSON.parse(leer("package.json")); } catch (e) { paquete = {}; }
resultado(paquete.main === "index.js" && paquete.scripts && paquete.scripts.start && paquete.scripts.test, "package.json tiene main, start y test");

// 8) Pruebas automáticas
try {
  const salida = execFileSync(process.execPath, ["pruebas.js"], { cwd: carpeta, encoding: "utf8" });
  const m = salida.match(/(\d+) pruebas pasaron/);
  resultado(m !== null && salida.includes("FALLÓ") === false, "Pruebas automáticas: " + (m ? m[1] : "?") + " pasaron, 0 fallaron");
} catch (e) {
  resultado(false, "Pruebas automáticas: no se pudieron ejecutar");
}

console.log("\n" + (fallos === 0 ? "TODO BIEN: no hay nada pendiente de lo que pidió el reporte." : "FALTAN " + fallos + " cosa(s): revisa las líneas con ✘."));
process.exit(fallos === 0 ? 0 : 1);