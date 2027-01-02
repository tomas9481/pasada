# Pasada

App para que cada nadador registre los tiempos de sus pasadas de entrenamiento (y de competencia) y pueda ver cómo evolucionan.

## El problema

Los tiempos de las pasadas de entrenamiento se pierden o terminan en un bloc de notas, y hoy el entrenador los pasa a un Excel poco intuitivo. La idea es que cada nadador cargue sus propios tiempos desde el celular en menos de un minuto, y que después la app los compare automáticamente para mostrar en qué mejoró y a qué le conviene prestar atención.

> Es un proyecto para aprender, hecho paso a paso. Todos los datos de ejemplo son inventados.

## Estado

**En marcha.** Ya funcionan la pantalla "Cargar tiempo", el diseño con estética de pileta y el **registro e inicio de sesión** con Supabase. La base de datos existe (tablas, permisos y reglas de acceso), pero **todavía no se guardan las pasadas en ella**: la lista "Mis tiempos" vive en memoria y se pierde al recargar la página. Todavía no hay gráficos.

### Acceso

- Una sola pantalla con dos modos: **Iniciar sesión** y **Crear cuenta** (nombre, email y contraseña de al menos 6 caracteres).
- Al registrarse se crea el perfil del nadador. Arriba de la pantalla principal se ve su nombre y un botón **Cerrar sesión**, que pide confirmación.
- Los errores se muestran en español y dicen qué hacer ("Email o contraseña incorrectos").

### Pantalla "Cargar tiempo"

Qué se puede hacer hoy en la pantalla:

- Elegir la **fecha** (viene con el día de hoy), la **pileta** (25 o 50 m), el **estilo** y la **distancia**. Las distancias disponibles cambian según el estilo y la pileta (por ejemplo, mariposa llega hasta 200 m y el combinado de 100 m solo se nada en pileta de 25).
- Escribir el **tiempo** con un campo "tipo calculadora": los dígitos entran por la derecha, así que escribir `1`, `0`, `5`, `3`, `2` muestra `1:05.32`.
- Elegir el **contexto**: entrenamiento o competencia. En entrenamiento se elige además el **tipo de trabajo** (completo, brazada o patada) y los **materiales**, con reglas que bloquean o exigen materiales según el tipo.
- Anotar **parciales** (opcional), tiempos acumulados cada 25, 50 o 100 m según la prueba.
- Agregar un **comentario** y guardar la pasada. Solo se puede guardar con un tiempo válido. Cada pasada lleva su propia fecha, así se comparan las del mismo día.
- Ver las pasadas cargadas como **tarjetas**: el borde de color indica si es entrenamiento o competencia.

Lo que viene: guardar y leer las pasadas desde la base, probar que un nadador no pueda ver los datos de otro, carga rápida de series completas, gráficos por estilo y distancia, y que se pueda instalar en el celular (PWA). Capturas de pantalla: pendientes.

## Cómo verlo

Hace falta tener [Node.js](https://nodejs.org) instalado y un proyecto propio en [Supabase](https://supabase.com) (el plan gratis alcanza), porque la app pide iniciar sesión.

1. En Supabase, abrí el **SQL Editor** y ejecutá el contenido de `pasada/supabase/schema.sql`. Crea las tablas, los permisos y las reglas de acceso. Se ejecuta una sola vez.
2. En **Authentication → Sign In / Providers → Email** desactivá "Confirm email" (solo para desarrollo).
3. Creá el archivo `pasada/.env` con los datos de **Project Settings → API**:

```
VITE_SUPABASE_URL=la URL de tu proyecto (sin /rest/v1)
VITE_SUPABASE_PUBLISHABLE_KEY=la clave publicable
```

4. Instalá y corré la app:

```
cd pasada
npm install
npm run dev
```

Abrí en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173/`).

El archivo `.env` está en `.gitignore` y no se sube al repo. La clave `service_role` de Supabase no se usa nunca en la app.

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

## Base de datos y privacidad

- **Tablas:** `perfiles` (nombre del nadador), `entrenadores` (se carga a mano en Supabase, desde la app no se puede escribir) y `pasadas` (una fila por pasada, con su propio id, fecha, pileta, contexto, estilo, tipo, distancia, materiales, tiempo, parciales y comentarios).
- **No hay tabla de entrenamientos:** la fecha, la pileta y el contexto van en cada pasada. El promedio de un día no se guarda, se calcula al consultar.
- **Los materiales y los parciales se guardan como arreglos** dentro de la fila. Sin material es un arreglo vacío.
- **Permisos en dos capas:** permisos de tabla (`GRANT`) y Row Level Security. Cada nadador ve, carga, corrige y borra solo sus pasadas. El entrenador puede ver las de todos, pero no modificarlas.
- **Datos reales:** hay menores entre los nadadores, así que antes de cargar datos reales hace falta autorización de padres o tutores (Ley 25.326). En el repo, todos los datos son inventados.

## Qué hay en el repo

- `diseno/`: maqueta HTML/CSS de la pantalla "Cargar tiempo".
- `pasada/`: la app, en React + TypeScript.
  - `supabase/schema.sql`: las tablas, los permisos y las reglas de acceso.
  - `src/App.tsx`: decide qué pantalla mostrar según haya sesión o no.
  - `src/Acceso.tsx`, `src/BarraUsuario.tsx` y `src/Confirmar.tsx`: el login y registro, el nombre con el botón de salir y el cartel de confirmación.
  - `src/sesion.ts` y `src/supabase.ts`: la conexión con Supabase y las funciones de registrar, entrar y salir.
  - `src/validacion.ts` y `src/mensajesError.ts`: revisión del formulario de acceso y errores en español.
  - `src/CargarTiempos.tsx`: la pantalla principal.
  - `src/Opciones.tsx`, `src/SelectorMateriales.tsx`, `src/EntradaTiempo.tsx` y `src/TarjetaPasada.tsx`: los componentes que reutiliza (grupos de botones, selector de materiales, campo de tiempo y tarjeta de una pasada).
  - `src/tipos.ts`: los tipos del dominio (estilo, tipo de trabajo, material, pileta, contexto y pasada).
  - `src/tiempo.ts` y `src/digitosTiempo.ts`: conversión entre texto, dígitos y centésimas.
  - `src/materiales.ts`, `src/distancias.ts`, `src/parciales.ts`, `src/fecha.ts` y `src/nombres.ts`: las reglas del dominio y los nombres para mostrar, como funciones puras.
  - Cada archivo de reglas tiene su `.test.ts` al lado, escrito con Vitest.

## Tecnologías

Usadas hoy: React, TypeScript, Vite, Vitest y Supabase (autenticación y PostgreSQL con Row Level Security para que cada nadador vea solo lo suyo). Las tipografías (Barlow Condensed y Figtree) se instalan con la app.

Previstas: Recharts para los gráficos, vite-plugin-pwa para que sea instalable y Vercel para publicarla.
