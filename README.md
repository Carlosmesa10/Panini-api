Panini API Punto 2 Taller 1

Presentado por: Carlos Mesa
Este proyecto es una API REST desarrollada con Node.js, Express y Prisma ORM, conectada a una base de datos en Supabase. Permite gestionar información sobre confederaciones, equipos y jugadores de fútbol, incluyendo sus relaciones y datos principales.

Características

CRUD completo para confederaciones, equipos y jugadores.

Conexión directa con Supabase mediante Prisma ORM.

Uso de Express para la creación de rutas y controladores.

Soporte para CORS y manejo de datos en formato JSON.

Endpoints principales
Confederaciones

GET /api/confederaciones → Lista todas las confederaciones.

POST /api/confederaciones → Crea una nueva confederación.

Equipos

GET /api/equipos → Obtiene todos los equipos.

POST /api/equipos → Crea un nuevo equipo (requiere confederación existente).

PUT /api/equipos/:id → Actualiza un equipo.

DELETE /api/equipos/:id → Elimina un equipo.

Jugadores

GET /api/jugadores → Lista todos los jugadores.

POST /api/jugadores → Crea un nuevo jugador (requiere equipo existente).

PUT /api/jugadores/:id → Actualiza un jugador.

DELETE /api/jugadores/:id → Elimina un jugador.
