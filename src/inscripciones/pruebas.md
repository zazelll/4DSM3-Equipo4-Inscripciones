# Pruebas · HU-C04 Atender a los alumnos por turno
Equipo 4 · Inscripciones · 4DSM3

## Criterios de aceptación
1. Cada alumno que llega toma turno y se encola.
2. «Atender» saca al primero y abre su inscripción.

## Pruebas automáticas
Comando: `npm test` → **12 pruebas pasaron**.
![](evidencias/00-npm-test.png)

## Pruebas del menú
Alumno A y alumno B: matrículas registradas, sin adeudo.

| # | Prueba | Resultado esperado | Evidencia |
|---|---|---|---|
| 1 | Abrir el programa con `npm start` | Muestra los servicios leídos y el menú | ![](evidencias/01-inicio.png) |
| 2 | Tomar turno con un alumno con adeudo | Rechaza por adeudo (RN-C06) | ![](evidencias/02-adeudo.png) |
| 3 | Tomar turno con `12345` | Rechaza: 10 dígitos (RN-C01) | ![](evidencias/03-matricula-invalida.png) |
| 4 | Tomar turno con `2526169999` | Rechaza: no está registrada | ![](evidencias/04-no-registrada.png) |
| 5 | Tomar turno con A y con B | Turnos 1 y 2 asignados (Criterio 1) | ![](evidencias/05-turnos.png) |
| 6 | Tomar turno con A otra vez | Rechaza: ya está formado | ![](evidencias/06-repetido.png) |
| 7 | Ver cola | A y B en orden de llegada | ![](evidencias/07-ver-cola.png) |
| 8 | Atender con la práctica `PR-09` | Rechaza: no existe; A sigue en la cola | ![](evidencias/08-practica-inexistente.png) |
| 9 | Atender con `PR-05` | Inscripción de A guardada y sale de la cola (Criterio 2) | ![](evidencias/09-atender-guardado.png) |
| 10 | A toma turno otra vez, se atiende a B en PR-05 y luego a A en PR-05 | Rechaza: ya inscrito (RN-C05); A sigue en la cola | ![](evidencias/10-practica-repetida.png) |
| 11 | Atender a A con `PR-04` y luego atender otra vez | «No hay alumnos en la cola» | ![](evidencias/11-cola-vacia.png) |
| 12 | Ver inscritos guardados con la matrícula de A | Aparecen sus inscripciones | ![](evidencias/12-inscritos.png) |

## Conclusión
Los 2 criterios de aceptación se cumplen y el programa sigue funcionando cuando una regla se rompe.