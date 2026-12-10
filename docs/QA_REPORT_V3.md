# Reporte de pruebas v3 · Defectos encontrados y corregidos

**Fecha:** 10 de diciembre de 2026
**Resultado:** 3 pasadas por módulo · **67 + 35 + 12 comprobaciones PASS · 0 fallos finales.**

## Defectos reales encontrados y corregidos

### 1. Gastos sin auditoría
`POST /api/gastos` creaba el gasto sin dejar rastro en auditoría.
- **Corrección:** registro `gasto_alta` al crear. Commit `5f46953`.
- **Retest:** gasto creado, auditoría presente, gasto borrado.

### 2. Mensajería entre empresas y sin auditoría
`POST /api/mensajes` permitía a un colaborador escribir a cualquier usuario, incluso de otra sociedad, y no dejaba auditoría.
- **Corrección:** bloqueo 403 para destinatarios de otra empresa no-directivos, permitir roles de grupo, y registro `mensaje`. Commits `5f46953`, `c02b3c5`.
- **Retest:** colaborador A→colaborador R de otra empresa 403; A→admin 201; A→sí mismo 201; R→A 403.

### 3. Fecha y hora imposibles aceptadas en eventos
`POST /api/eventos` aceptaba `2026-13-99` y `25:99` por validar solo el formato.
- **Corrección:** validación de fecha real (mes 1–12, día válido) y hora real (00–23, 00–59). Commit `901ec93`.
- **Retest:** ambas entradas devuelven 400; la agenda real sigue creando eventos válidos.

## Pasadas ejecutadas

1. **Humo 67 checks** — app, panel, API, PWA, seguridad básica.
2. **Adversaria 35 checks** — validación, alcance, auditoría, XSS/SQLi/SSRF/traversal, límites.
3. **Regresión 12 checks** — salud, auth, validación de eventos, integridad SQLite, datos limpios, app y panel sin errores.

## Limpieza

- Tareas, docs, gastos, negocios, productos y eventos de prueba: **0 residuales**.
- Eventos reales intactos: Hotel María Paula (15 dic) y Gulf Bridge (23 dic).
- Usuarios activos: 4.
- Integridad SQLite: `ok`.

## Límites externos (no son fallos del sistema)

Correo IMAP sin cuenta, OAuth/ERP/banco sin credenciales, 2FA inactivo, instalación física y micrófono de dispositivo no probados.
