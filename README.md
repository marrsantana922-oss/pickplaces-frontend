# PickPlaces - Frontend

App en React (Vite) donde cada usuario elige los lugares que quiere visitar. Los lugares disponibles se ordenan según la cercanía a tu ubicación.

## Qué hay en `src/`

- `App.jsx`: guarda el usuario elegido y sus lugares, y pide al backend los cambios al agregar o sacar un lugar.
- `http.js`: todas las llamadas (`fetch`) al backend. La dirección sale de la variable `VITE_API_URL`; si no existe, usa `http://localhost:3000`.
- `loc.js`: calcula la distancia entre dos puntos y ordena los lugares.
- `components/Users.jsx`: lista de usuarios, crear un usuario nuevo y borrar el elegido.
- `components/AvailablePlaces.jsx`: trae los lugares disponibles y los ordena por cercanía.
- `components/Places.jsx`: muestra una lista de lugares con su foto.
- `components/DeleteConfirmation.jsx`: cartel de confirmación al sacar un lugar (se confirma solo a los 3 segundos).
- `components/Modal.jsx`, `Error.jsx` y `ProgressBar.jsx`: ventana emergente, mensaje de error y barra de progreso.

## Cómo correrlo

1. Levantar el backend en http://localhost:3000.
2. `npm install`
3. `npm run dev`

Para probar otra ubicación, simularla en las herramientas del navegador y recargar la página.

## Despliegue

Está desplegado en Vercel. Antes de desplegar hay que cargar la variable de entorno `VITE_API_URL` con la dirección del backend en Render (con `https://` y sin `/` al final). Si esa dirección cambia, hay que volver a desplegar el front, porque Vite la toma al construir la app.