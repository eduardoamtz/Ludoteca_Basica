# - API Básica de una LUDOTECA

API desarrollada con Node.js, TypeScript y PostgreSQL para la gestión de juegos y artículos en una ludoteca

Permite:

- Consulta, Registro y Actualización de juegos y artículos
- Búsqueda por nombre o descripción
- Filtro por disponibilidad (cantidad de stock)

### Pasos para probar:

1. Iniciar el servidor con `npm run dev`
2. Abrir el navegador en `http://localhost:3000/api-docs`
3. Seleccionar un endpoint para probar
4. Hacer clic en "Try it out"
5. Completar los parámetros necesarios
6. Presionar "Execute"
7. Revisar la respuesta del servidor

Swagger permite probar:

- Consulta por id de juegos y articulos
- Registro y Actualización por id de juegos y articulos

El proyecto incluye una interfaz básica desarrollada en React y unos componentes de MaterialTailwind para visualizar juegos y artículos

### Como ejecutar el Frontend

1. Acceder a la ruta /ludoteca/frontend-ludoteca
2. Iniciar el servidor con `npm run dev`
3. Abrir el navegador en `http://localhost:5173`

En la página principal se encuentra una barra de búsqueda. Al escribir el nombre o parte del nombre de un juego o artículo y dar enter, el sistema realiza una consulta al endpoint /buscar y actualiza los resultados automáticamente.
Si no existen coincidencias, se muestra un mensaje indicando que no hay resultados.

Debajo de la barra de búsqueda se encuentran los botones:
- Disponibles
- No disponibles
- Todos
El botón "Disponibles" muestra únicamente registros con cantidad > 0
El botón "No disponibles" muestra únicamente registros con cantidad = 0
El botón "Todos" muestra todos los registros sin aplicar filtro


### Decisiones técnicas
- Se implementó una arquitectura tipo MVC para separar responsabilidades
- Se implementó un endpoint `/buscar` para realizar búsquedas dinámicas por nombre o descripción
- Se añadió el campo `cantidad` para controlar la disponibilidad de juegos y artículos