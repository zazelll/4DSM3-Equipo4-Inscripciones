# Pruebas · HU-C04 Atender a los alumnos por turno
Equipo 4 · Inscripciones · 4DSM3

## Criterios de aceptación
1. Cada alumno que llega toma turno y se encola.
2. «Atender» saca al primero y abre su inscripción.

## Pruebas automáticas
Comando: `npm test` → **17 pruebas pasaron**.
![](evidencias/00-npm-test.png)

## Pruebas del menú
Las pruebas del menú se hicieron en la página web (`index.html`), porque ahí se ve gráficamente. Capturas reales del 28 de noviembre de 2026.

| # | Prueba | Resultado esperado | Evidencia |
|---|---|---|---|
| 1 | Abrir el programa con `npm start` | Muestra los servicios leídos (35 registros de resultados_practicas, 7 alumnos) y el menú | ![](evidencias/01-npm-start.png) |
| 2 | Alumno con adeudo (matrícula `2526160001`) | Rechaza por adeudo de material, monto 350 (RN-C06) | ![](evidencias/02-adeudo-rn-c06.png) |
| 3 | Tomar turno con Christian (`2526160257`), sin adeudo | Turno 1 asignado (Criterio 1) | ![](evidencias/03-turno-christian.png) |
| 4 | Atender en la práctica `PR-02` | Solicitud SOL-0038 dejada: INS-2526160257-PR-02, y sale de la cola (Criterio 2) | ![](evidencias/04-atender-pr-02.png) |
| 5 | Atender otra vez en la práctica `PR-02` | Rechaza: ya inscrito en este taller (RN-C05); el alumno sigue en la cola | ![](evidencias/05-repetido-rn-c05.png) |
| 6 | Ver inscritos guardados | Aparecen 9 registros, entre ellos INS-2526160257-PR-02 y INS-2526160257-PR-05 | ![](evidencias/06-inscritos-guardados.png) |

## Conclusión
Los 2 criterios de aceptación se cumplen y el programa sigue funcionando cuando una regla se rompe.
