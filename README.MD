# Pasada
es una app que permite a los nadadores registrar los tiempos que hacen en pasadas de x cantidad de metros y estilo. 
la idea es que puedan anotar sus marcas y que se compare automaticamente a lo largo del tiempo. permitiendo ver en donde hay mejoras y a que deberia prestarle mas atencion

## Estado
empezado. boceto escrito en html y css + la funcion de que permite cargar el tiempo. no hay base de datos aun

## Qué hay en el repo
- diseno/: maqueta HTML/CSS de la pantalla "Cargar tiempo"
- pasada/: proyecto React + TypeScript
  - src/tiempo.ts: función que convierte "1:05.32" en 6532 centésimas

## Cómo verlo 
estos comandos permiten ver la funcion 
'''
cd pasada
npm install
npx vitest run 
''' 
Para ver la maqueta, abrí `diseno/cargar-tiempo.html` en el navegador.

## decsiones 
 -  El tiempo se guarda como entero en centésimas, para ordenar y promediar fácil.
  - Dos tiempos solo se comparan si coinciden estilo, tipo, distancia, pileta, contexto y material.

## Stack previsto
(React, TypeScript, Vite, Supabase)