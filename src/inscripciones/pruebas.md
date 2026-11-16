# Pruebas · HU-C04 Atender a los alumnos por turno
Equipo 4 · Inscripciones · 4DSM3

## Criterios de aceptación
1. Cada alumno que llega toma turno y se encola.
2. «Atender» saca al primero y abre su inscripción.

## Pruebas automáticas
Comando: `node src/inscripciones/pruebas.js` → **8 pruebas pasaron**.

## Pruebas del menú

| # | Prueba | Resultado esperado | Resultado | Evidencia |
|---|---|---|---|---|
| 1 | Turno con alumno con adeudo (2526160001) | Rechaza por adeudo (RN-C06) | ✔ | ![](evidencias/01-adeudo.png) |
| 2 | Turno con matrícula `12345` | Rechaza por no tener 10 dígitos (RN-C01) | ✔ | ![](evidencias/02-matricula-invalida.png) |
| 3 | Turno con [2526160002] | Turno 1 asignado (Criterio 1) | ✔ | ![](evidencias/03-turno1.png) |
| 4 | Turno con [2526160003] | Turno 2 asignado | ✔ | ![](evidencias/04-turno2.png) |
| 5 | Repetir la matrícula de la prueba 3 | Rechaza: ya está formado | ✔ | ![](evidencias/05-repetido.png) |
| 6 | Ver cola | Muestra los 2 alumnos en orden de llegada | ✔ | ![](evidencias/06-ver-cola.png) |
| 7 | Atender siguiente | Atiende el turno 1 (Criterio 2) | ✔ | ![](evidencias/07-atender.png) |
| 8 | Ver inscripciones abiertas | Aparece la inscripción del turno 1 | ✔ | ![](evidencias/08-inscripciones.png) |
| 9 | Atender con la cola vacía | Mensaje «No hay alumnos en la cola» | ✔ | ![](evidencias/09-cola-vacia.png) |

## Conclusión
Los 2 criterios de aceptación se cumplen y el programa sigue funcionando cuando una regla se rompe.