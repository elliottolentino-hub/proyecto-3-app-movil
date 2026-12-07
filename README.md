# proyecto-3-app-movil

Proyecto del curso con backend en Express (filtrado GET por querystring), conexión mediante URL configurable de Ngrok, servicio HTTP en Angular, persistencia de nombre de usuario con `ApplicationSettings` y gestión reactiva con Redux para "Leer ahora".

## Cómo funciona cada parte
- `backend/server.js`: expone el endpoint `GET /items?q=...` con filtrado por querystring.
- `mobile-app/src/app/config/app.config.ts`: guarda la URL de Ngrok para conectar con el API en Express.
- `mobile-app/src/app/services/items.service.ts`: servicio de Angular que realiza la petición HTTP.
- `mobile-app/src/app/services/settings.service.ts` y `pages/settings.component.ts`: leen y guardan de forma persistente el nombre de usuario.
- `mobile-app/src/app/pages/search-favorites-settings.component.ts` y `pages/favorites.component.ts`: permiten buscar, marcar favoritos y despachar "Leer ahora" a Redux.
- `mobile-app/src/app/store/reading.store.ts` y `pages/home.component.ts`: manejan el store de Redux y actualizan reactivamente "Leer ahora" en la pantalla principal.
- 
