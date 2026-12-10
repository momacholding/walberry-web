# Auditoría de funcionalidad y uso · app y panel

**Fecha:** 10 de diciembre de 2026
**Enfoque:** uso real — coherencia de cifras, acciones que funcionan, estados vacíos y navegación, no solo "carga sin errores".

## Hallazgos corregidos (desplegados)

### 1. Contador de aprobaciones incoherente
Tres cifras distintas para lo mismo: Home 33, Avisos 9, API 32 pendientes.

- **Causa raíz:** el Home calculaba `propuestas − aceptadas`, que **incluía propuestas descartadas** como si estuvieran pendientes.
- **Corrección:** `/api/actas` ahora expone `pendientes`; el Home suma solo pendientes (32). Los Avisos filtran actas con pendientes reales (8).
- **Commits:** brain `de986b9`, web `ba6a926`.

### 2. Chip de recordatorios inflado
Los Avisos mostraban "Reminders 8" pero la lista tenía 6, porque el chip contaba también los recordatorios ya hechos.

- **Corrección:** el chip cuenta solo los no hechos (6). Ahora `All 16 = Approvals 8 + Tasks 2 + Reminders 6`.
- **Commit:** `e9640b6`.

### 3. Tareas abiertas duplicadas
La extracción/aceptación de propuestas podía crear la misma tarea dos veces (mismo título y sociedad), lo que producía Home=11 vs Tareas=13.

- **Corrección:** al aceptar una propuesta se evita crear una tarea abierta idéntica ya existente.
- **Commit:** brain `11a10d3`.

## Verificaciones de uso (sin errores)

- Click-through de la app: Home, fotos, grabación, asistente, personas, chat, actas, nueva tarea, gastos, alertas — **todos renderizan contenido y sin errores de consola/red**.
- Home: tarjetas de reunión, contratos, inbox, finanzas, tareas y aprobaciones abren su sección real.
- Selectores Today/This week/This month funcionan.
- Sin scroll horizontal en 360/390/430 px.
- Panel: 17 secciones cargan con contenido, sin errores.
- Service worker `v8`, shell offline, integridad SQLite `ok`.

## Pendiente (requiere confirmación por ser destructivo)

Quedan **2 tareas abiertas duplicadas** de datos antiguos (mismo título, misma sociedad):

- `Cerrar el tramo puente` — ids 1 y 11
- `Cena con el cliente Nortia` — ids 3 y 6

La causa ya está corregida para que no se repita. Eliminar los duplicados es una operación destructiva y no se ejecutó sin consentimiento.

Comando de limpieza (borra la copia más nueva de cada par y deja la original):

```bash
TK=$(cat /tmp/tok_admin)
curl -sS -X DELETE -H "Authorization: Bearer $TK" https://api.walberryholdings.com/api/tareas/11
curl -sS -X DELETE -H "Authorization: Bearer $TK" https://api.walberryholdings.com/api/tareas/6
```

Tras ejecutarlo, Home y Tareas quedarán ambos en 11.

## Límites externos (no son fallos)

Correo IMAP sin cuenta, OAuth/ERP/banco sin credenciales, 2FA inactivo, instalación física y micrófono de dispositivo no probados.

## Demo de solo lectura (añadido)

Se creó `demo@walberryholdings.com` (rol `auditor`) y se detectó que el rol auditor **no bloqueaba escrituras reales** (solo avisaba en la UI). Corrección: guard global que rechaza POST/PUT/DELETE/PATCH para auditor (403 "Tu rol es de solo lectura."), dejando lecturas, cambio de ámbito, chat, logout y perfil propio. Commit `e2e4574`.
