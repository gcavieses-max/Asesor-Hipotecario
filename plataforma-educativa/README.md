# Plataforma Educativa (prototipo estático)

Resumen
- Prototipo estático para recibir alumnos en salas, acceder a material y realizar pruebas.
- Toda la información se guarda en el navegador (localStorage). No hay servidor ni autenticación.

Cómo abrir
1. Abre `plataforma-educativa/index.html` en el navegador (doble clic o `Live Server`).

Funcionalidades incluidas
- Listado de salas y enlace para entrar a cada una.
- Unirse a una sala (nombre de alumno) — se almacena en localStorage.
- Visualizar y añadir (modo docente) materiales dentro de la sala.
- Prueba de ejemplo con calificación local; resultados guardados en localStorage.

Limitaciones
- Sin autenticación real ni persistencia en servidor.
- Datos sólo disponibles en el mismo navegador y dispositivo.

Siguientes pasos recomendados
- Añadir backend (API + DB) para persistencia y autenticación.
- Implementar roles reales y panel de administración.
- Añadir video en tiempo real (WebRTC) o integración con Zoom/Meet.

Despliegue
- Esta carpeta está configurada para publicarse en GitHub Pages (workflow -> `.github/workflows/deploy-pages.yml`).
- URL pública (puede tardar unos minutos después del primer push): `https://gcavieses-max.github.io/Asesor-Hipotecario/`

Si quieres, puedo:  
- (A) extender esto a un MVP con backend (Next.js + SQLite/Postgres),  
- (B) implementar autenticación con Firebase,  
- (C) mejorar UI y añadir más tipos de preguntas.

Indica qué opción prefieres y la implemento.