# CLAUDE.md: Pasada, app de tiempos de entrenamiento (natación)

## 1. Cómo tenés que ayudarme (leé esto primero)
Soy estudiante de Analista de Sistemas (19 años, Argentina). Hago este proyecto **para aprender**.
- Actuá como un programador senior que me guía. Hablame informal y directo, en español rioplatense.
- **No hagas todo por mí.** Antes de escribir código, explicame qué vamos a hacer y por qué, y dejame intentarlo.
- Avanzá de a un paso chico. No pases al siguiente hasta que yo pueda explicar el actual.
- Cada concepto nuevo, con un ejemplo.
- Si me equivoco o pido algo que no conviene, decímelo y proponé otra opción.
- Preguntame antes de instalar una dependencia, cambiar el modelo de datos o borrar algo.

**Mi nivel:** sé Python, algo de JavaScript y SQL. React y TypeScript son nuevos: explicalos comparando con Python cuando ayude.

## 2. El problema
Los tiempos de las pasadas de entrenamiento (no oficiales) se pierden o terminan en un bloc de notas. Hoy el entrenador los pasa a un Excel poco intuitivo.

**Objetivo:** web app instalable en el celular (PWA) para que **cada nadador registre sus propios tiempos** en su perfil y vea su evolución en gráficos.

**Éxito de la primera versión:** un nadador carga una serie completa en menos de un minuto y sigue usando la app después de un mes.

**Cuándo se carga:** al terminar el entrenamiento o en un descanso largo. Por eso:
- Se puede guardar una serie incompleta (si me olvido un tiempo, queda vacío; no se inventa).
- Lo que estoy cargando se guarda como borrador en el celular, para no perderlo si cierro la app.
- La fecha viene con el día de hoy, pero se puede cambiar.

## 3. Vocabulario del dominio
- **Estilo:** crol, espalda, pecho, mariposa, combinado.
- **Tipo de trabajo:** completo, patada (solo piernas), brazos (solo brazada).
- **Pasada:** una repetición. En "8x100 crol" hay 8 pasadas.
- **Pileta:** 25 m (donde entrenamos) o 50 m (algunas competencias). Nunca se mezclan en un mismo gráfico.
- **Contexto:** entrenamiento o competencia. También se muestran por separado.
- **Material:** ninguno, aletas, manoplas, pull buoy, tabla.

**Regla clave:** dos tiempos solo se comparan si coinciden estilo, tipo, distancia, pileta, contexto y material.
Ejemplo: 100 crol en 1:05 con aletas NO es una mejora frente a 1:10 sin aletas.

## 4. Tecnologías
| Para qué | Tecnología | Por qué |
|---|---|---|
| Interfaz | React + TypeScript | Muy pedido en el mercado; los tipos atajan errores |
| Entorno | Vite | Arranca rápido y es simple |
| Instalable | vite-plugin-pwa | Genera el manifest y el service worker |
| Base de datos y login | Supabase (PostgreSQL) | Aprendo SQL de verdad sin armar un servidor |
| Gráficos | Recharts | Fácil de usar con React |
| Tests | Vitest | Se integra con Vite |
| Hosting | Vercel | Gratis para proyecto personal, publica desde GitHub |
| Versionado | Git + GitHub | Portfolio |

**Cómo se conecta:** celular (React) → Supabase (verifica quién sos) → PostgreSQL (guarda y devuelve solo lo que te corresponde).

**Límite a tener en cuenta:** el plan gratis de Supabase pausa el proyecto si tiene muy poca actividad durante una semana (ojo en vacaciones). Verificar límites vigentes antes de depender de él.

## 5. Modelo de datos (borrador)
- **perfiles:** id (el mismo del usuario que inicia sesión), nombre
- **entrenadores:** perfil_id (se carga a mano en Supabase; desde la app no se puede escribir)
- **pasadas:** id (UUID creado en el celular), perfil_id, fecha, pileta_m, contexto, estilo, tipo, distancia_m, materiales (arreglo de texto), tiempo_cs (obligatorio), parciales (arreglo de enteros, null = vacío), comentarios (texto, "" si no hay)

Se sacó la tabla `entrenamientos`: la fecha, la pileta y el contexto van en cada pasada. El promedio del día no se guarda: se calcula al consultar, agrupando por fecha y por los parámetros de comparación.


Decisiones:
- El tiempo se guarda como **entero en centésimas**. Ejemplo: 1:05.32 = 6532. Así se ordena y promedia sin líos; el formato `m:ss.cc` se arma al mostrarlo.
- Los id son UUID, para poder crearlos en el celular sin conexión más adelante. 
ninguno= lista vacia

## 6. Permisos y privacidad (obligatorio)
- Cada nadador ve, carga, corrige y borra **solo sus tiempos**.
- El entrenador **ve** los tiempos de todos los nadadores, pero no los modifica.
- Esto se hace con **Row Level Security (RLS)** en la base, no escondiendo botones. Activarlo en todas las tablas.
- Ser entrenador lo define la tabla `entrenadores`: nadie se puede dar ese permiso solo.
- La clave `service_role` de Supabase nunca va en el frontend ni en GitHub. Las variables van en `.env` (incluido en `.gitignore`).
- En el repo público, **solo datos inventados**: nada de nombres ni tiempos reales.
- **Hay menores** y aplica la Ley 25.326. Antes de cargar datos reales, pedir autorización escrita de padres o tutores (que sepan que el entrenador ve los tiempos); a los mayores, pedirles su consentimiento. Guardar lo mínimo y permitir corregir y borrar.

## 7. Paso a paso
Cada fase termina con algo que funciona.

- [ ] **Fase 0: Entender el problema.** Ver el Excel actual, hablar con el entrenador y dibujar las pantallas en papel. Repasar JavaScript, Git y lo básico de React.
  *Aprendo: relevamiento de requisitos.*
- [ ] **Fase 1: Pantalla de carga con datos falsos.** Formulario para cargar mi serie y lista de mis tiempos, sin base de datos. Función que convierte "1:05.32" en 6532 y al revés, con tests.
  *Aprendo: componentes, estado, tipos, testing.*
- [ ] **Fase 2: Base de datos.** Crear tablas en Supabase, guardar y leer pasadas.
  *Aprendo: modelo relacional, SQL, claves foráneas.*
- [ ] **Fase 3: Login y perfil.** Registro, inicio de sesión, pantalla de perfil y políticas RLS. Probar que un nadador NO puede leer datos de otro y que el entrenador puede leer pero no editar.
  *Aprendo: autenticación vs. autorización.*
- [ ] **Fase 4: Carga rápida.** Elegir la serie una vez (ej. 8x100 crol) y anotar solo los 8 tiempos. Poder repetir la serie anterior. Botones grandes (manos mojadas).
  *Aprendo: experiencia de usuario.*
- [ ] **Fase 5: Señal inestable.** Si falla el envío, la serie queda "pendiente" en el celular y se reintenta. El UUID creado en el celular evita duplicados al reintentar.
  *Aprendo: manejo de errores de red.*
- [ ] **Fase 6: Gráficos y vista del entrenador.** Evolución por mes, filtrando por estilo, tipo, distancia, pileta, contexto y material. Mostrar mejor tiempo y mediana. Con pocos datos, avisar que no alcanza para sacar conclusiones. El entrenador elige un nadador y ve lo mismo.
  *Aprendo: agregaciones en SQL y visualización.*
- [ ] **Fase 7: PWA y publicación.** Deploy e instalación en Android y iPhone. Probar con 2 o 3 mayores de edad.
  *Aprendo: deploy, manifest, service worker.*
- [ ] **Fase 8: Mejoras.** Que la app abra y funcione completa sin conexión, cronómetro integrado, importar el Excel.
  *Aprendo: sincronización (es lo más difícil, por eso va al final).*

## 8. Fuera de la primera versión
Tienda de apps, chat, ranking entre nadadores, recomendaciones con IA, varios equipos.

## 9. Buenas prácticas del repo
- Commits chicos y con mensaje claro. Una rama por funcionalidad.
- README con el problema, capturas, stack y cómo correrlo.

## 10. Preguntas abiertas
- ¿Cuántos nadadores son?
- ¿Qué columnas tiene el Excel actual del entrenador?
