# Pasada

App para que cada nadador registre los tiempos de sus pasadas de entrenamiento (y de competencia) y pueda ver cómo evolucionan.

## El problema

Los tiempos de las pasadas de entrenamiento se pierden o terminan en un bloc de notas, y hoy el entrenador los pasa a un Excel poco intuitivo. La idea es que cada nadador cargue sus propios tiempos desde el celular en menos de un minuto, y que después la app los compare automáticamente para mostrar en qué mejoró y a qué le conviene prestar atención.

> Es un proyecto para aprender, hecho paso a paso. Todos los datos de ejemplo son inventados.

## Estado

**Fase 1 (pantalla de carga con datos falsos): en marcha.** Ya funciona la pantalla "Cargar tiempo": se carga una pasada y aparece en una lista. La lista vive en memoria, así que se pierde al recargar la página. **Todavía no hay base de datos, login ni gráficos.**

Qué se puede hacer hoy en la pantalla:

- Elegir la **fecha** (viene con el día de hoy), la **pileta** (25 o 50 m), el **estilo** y la **distancia**. Las distancias disponibles cambian según el estilo y la pileta (por ejemplo, mariposa llega hasta 200 m y el combinado de 100 m solo se nada en pileta de 25).
- Escribir el **tiempo** con un campo "tipo calculadora": los dígitos entran por la derecha, así que escribir `1`, `0`, `5`, `3`, `2` muestra `1:05.32`.
- Elegir el **contexto**: entrenamiento o competencia. En entrenamiento se elige además el **tipo de trabajo** (completo, brazada o patada) y los **materiales**, con reglas que bloquean o exigen materiales según el tipo.
- Anotar **parciales** (opcional), tiempos acumulados cada 25, 50 o 100 m según la prueba.
- Agregar un **comentario** y guardar la pasada.

Lo que viene: base de datos (Supabase), login y permisos, carga rápida de series completas, gráficos por estilo y distancia, y que se pueda instalar en el celular (PWA). Capturas de pantalla: pendientes.

## Cómo verlo

Hace falta tener [Node.js](https://nodejs.org) instalado.

```
cd pasada
npm install
npm run dev
```

Abrí en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173/`).

Para correr los tests:

```
cd pasada
npx vitest run
```

También hay una maqueta de diseño hecha solo en HTML y CSS, sin instalar nada: abrí `diseno/cargar-tiempo.html` en el navegador. Fue el boceto de la pantalla, y la versión real en React la reemplaza.

## Reglas del dominio

- **El tiempo se guarda como un entero en centésimas** (1:05.32 = 6532). Así se ordena y se promedia sin líos, y el formato `m:ss.cc` se arma al mostrarlo.
- **Dos tiempos solo se comparan si coinciden** estilo, tipo de trabajo, distancia, pileta, contexto y materiales. Un 100 crol con aletas no es una mejora frente a un 100 crol sin aletas. Los materiales se guardan ordenados para que el orden de elección no importe.
- **Sin material es una lista vacía**, no un valor especial.
- **Materiales según el tipo de trabajo:**
  - Completo: aletas, manoplas, snorkel y paracaídas.
  - Brazada: pull buoy obligatorio, y además manoplas, snorkel, paracaídas y liga.
  - Patada: tabla obligatoria, y además aletas y paracaídas.
- **En competencia** no hay materiales ni se distingue el tipo de trabajo: se guarda como completo y sin material.
- **Los parciales son tiempos acumulados** en puntos intermedios de la prueba. El último punto es el tiempo total, así que no se anota aparte. En pruebas de 400 m o más se anota cada 100 m.

## Qué hay en el repo

- `diseno/`: maqueta HTML/CSS de la pantalla "Cargar tiempo".
- `pasada/`: la app, en React + TypeScript.
  - `src/CargarTiempos.tsx`: la pantalla principal.
  - `src/Opciones.tsx`, `src/SelectorMateriales.tsx` y `src/EntradaTiempo.tsx`: los componentes que reutiliza (grupos de botones, selector de materiales y campo de tiempo).
  - `src/tipos.ts`: los tipos del dominio (estilo, tipo de trabajo, material, pileta, contexto y pasada).
  - `src/tiempo.ts` y `src/digitosTiempo.ts`: conversión entre texto, dígitos y centésimas.
  - `src/materiales.ts`, `src/distancias.ts`, `src/parciales.ts` y `src/fecha.ts`: las reglas del dominio, como funciones puras.
  - Cada archivo de reglas tiene su `.test.ts` al lado, escrito con Vitest.

## Tecnologías

Usadas hoy: React, TypeScript, Vite y Vitest.

Previstas: Supabase (PostgreSQL con Row Level Security para que cada nadador vea solo lo suyo), Recharts para los gráficos, vite-plugin-pwa para que sea instalable y Vercel para publicarla.
