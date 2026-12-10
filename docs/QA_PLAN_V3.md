# Plan de pruebas v3 · Búsqueda activa de defectos

**Fecha:** 10 de diciembre de 2026
**Propósito:** no conformarse con "carga sin errores"; detectar bugs, mal funcionamiento, conexiones y fugas de ámbito.

## Principio

Cada módulo se revisa **mínimo 3 veces**, con una dimensión distinta en cada pasada:

1. **Pasada 1 · Humo** — cargar y verificar estado normal, vacío y con datos.
2. **Pasada 2 · Adversaria** — entradas inválidas, permisos, integridad, auditoría, seguridad y límites.
3. **Pasada 3 · Regresión** — confirmar que las correcciones no rompen nada y que los datos quedan limpios.

## Dimensiones de ataque por módulo

| Dimensión | Qué se comprueba |
|---|---|
| Validación | título vacío, fecha/hora imposibles, importe <= 0, nombre < 2, base64 inválido, JSON malformado |
| Alcance/permisos | colaborador contra otra sociedad, roles de grupo, revocación, mensajes entre empresas |
| Integridad | crear→leer→auditar→borrar; tabla intacta tras inyección; doble envío |
| Auditoría | cada escritura deja rastro (tareas, eventos, gastos, docs, equipo, mensajes) |
| Seguridad | XSS almacenado, SQLi, SSRF, path traversal en nombres de archivo, cabeceras |
| Errores | 404 en ids inexistentes, 400 en entradas malas, 413 en archivos grandes |
| UI | consola y red limpias, sin scroll horizontal, secciones renderizadas |

## Módulos

M00 arranque/login · M01 Home · M02 asistente · M03 tareas/calendario · M04 inbox · M05 actas/audio · M06 fotos/gastos · M07 personas/alertas/perfil · M08 móvil/PWA · M09–M17 panel web · M18–M19 API CRUD/archivos · M20 integraciones · M21 seguridad · M22 no funcional · M23 limpieza/regresión.

## Bucle de ejecución

1. Ejecutar pasada.
2. Si falla: clasificar, corregir causa raíz, revisar código.
3. Repetir el módulo completo.
4. Avanzar solo con PASS.
5. Al final, verificar que no quedan datos de prueba.
