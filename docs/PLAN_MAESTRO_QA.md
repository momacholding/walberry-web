# Plan maestro de pruebas y certificación · Walberry AI-OS

**Versión:** 2.0  
**Fecha:** 10 de diciembre de 2026  
**Modo:** ejecución por módulos, empezando por la app.  
**Regla:** ningún módulo avanza al siguiente hasta que su gate esté en PASS.

Este documento complementa `PLAN_PRUEBAS_WALBERRY.md`. Ese archivo contiene el catálogo de casos; este define cómo se ejecutan, cómo se corrigen los fallos y cómo se certifica el sistema completo.

## 1. Objetivo

Certificar que cada módulo de Walberry AI-OS funciona de punta a punta:

- frontend app/PWA y panel web;
- backend/API;
- base de datos;
- permisos por rol y empresa;
- integraciones;
- modelo de IA y herramientas;
- seguridad;
- rendimiento, accesibilidad, idioma y offline.

No se acepta “se ve bien” como resultado. Cada módulo debe entregar evidencia de:

1. UI en estados normal, vacío, carga y error.
2. Peticiones de red esperadas y sin errores.
3. API con códigos HTTP y esquema correctos.
4. Datos que coinciden entre pantalla, API y base de datos.
5. Permisos correctos para cada rol.
6. Acción de escritura persistida y auditada.
7. Sin secretos expuestos.
8. Sin errores de consola.

## 2. Entornos, accesos y datos

| Elemento | Valor |
|---|---|
| Panel | `https://panel.walberryholdings.com` |
| App | `https://panel.walberryholdings.com/?app=1` |
| API | `https://api.walberryholdings.com` |
| Salud | `GET /api/salud` |
| Descarga | `https://panel.walberryholdings.com/download.html` |
| Repos | `walberry-web`, `walberry-brain` |

Datos de referencia actuales:

- usuario principal: Mauro, CEO/holding;
- empresas: Walberry, Blackfield, BlockEstate, Tall Oak, Gulf Bridge, Top Expo y una adicional;
- tareas: 13 abiertas, 9 hechas; el Home deduplica a 11;
- actas: 45;
- eventos: 15 dic 20:00 Hotel María Paula y 23 dic 14:00 Gulf Bridge;
- correo: sin cuenta conectada;
- contratos: 0 registros;
- gastos: 2 movimientos, 1.690 AED;
- finanzas: demo hasta conectar ERP/banco.

Reglas de datos:

1. No usar datos personales reales en pruebas destructivas.
2. Crear una empresa/usuarios de prueba si se van a borrar datos.
3. Guardar snapshot de `brain.db` antes de escrituras masivas.
4. Restaurar los datos al terminar y comprobar que la auditoría registró la prueba.
5. No cambiar el modelo de IA durante una tanda; el modelo es una variable controlada.

## 3. Puerta de calidad por módulo

Cada módulo tiene cinco estados:

- `QUEUED`: pendiente.
- `RUNNING`: en ejecución.
- `PASS`: todos los criterios aprobados.
- `FAIL`: al menos un P0/P1 falla.
- `BLOCKED`: no se puede probar por entorno, credencial o dependencia.

Un módulo solo pasa a `PASS` si:

- 100% de casos P0 ejecutados y PASS;
- 100% de casos P1 ejecutados y PASS, o excepción aprobada por escrito;
- sin errores de consola;
- sin peticiones fallidas no explicadas;
- evidencia adjunta;
- datos restaurados;
- revisión de código del cambio, si hubo corrección.

Si un caso falla:

1. Se registra defecto con evidencia.
2. Se clasifica severidad.
3. Se corrige la causa raíz, no solo el síntoma.
4. Se revisa el código corregido.
5. Se repite **todo el módulo**, no solo el caso.
6. Se ejecutan las regresiones de módulos que consumen ese dato o pantalla.
7. Solo entonces se avanza.

## 4. Orden de ejecución

| # | Módulo | Superficie | Depende de |
|---|---|---|---|
| M00 | Arranque, login, sesión y PWA | App | — |
| M01 | Home Daily Desk | App | M00 |
| M02 | Asistente | App | M01 |
| M03 | Tareas y calendario | App | M00 |
| M04 | Inbox | App | M00 |
| M05 | Actas y grabación | App | M00 |
| M06 | Fotos y gastos | App | M00 |
| M07 | Personas, chat, alertas y perfil | App | M00 |
| M08 | Navegación, menú deslizable, offline y calidad móvil | App | M01–M07 |
| M09 | Acceso, sesión, 2FA y roles | Panel web | M00 |
| M10 | Today y dashboards | Panel web | M09 |
| M11 | Asistente web | Panel web | M09 |
| M12 | Personas, membresías y permisos | Panel web | M09 |
| M13 | Actas, propuestas y tareas | Panel web | M09 |
| M14 | Documentos y conectores | Panel web | M09 |
| M15 | Inbox del panel | Panel web | M09 |
| M16 | Work, Finance, Business, Contracts, Products y Systems | Panel web | M09 |
| M17 | Agents, Tools, Model, Audit y Report | Panel web | M09 |
| M18 | Autenticación, ámbito y CRUD de API | Backend | M09 |
| M19 | Archivos, correo, eventos, docs y auditoría | Backend | M18 |
| M20 | LLM, búsqueda web, IMAP, OAuth y OCR | Integraciones | M18 |
| M21 | Seguridad y aislamiento | Todo | M00–M20 |
| M22 | Rendimiento, accesibilidad, i18n y PWA | Todo | M00–M20 |
| M23 | Regresión final y certificación | Todo | M00–M22 |

## 5. Módulos de app

### M00 · Arranque, login, sesión e instalación

**Objetivo:** garantizar que cualquiera entra o es rechazado correctamente y que la app se instala sin fricción.

Casos mínimos:

- sin sesión → welcome/login;
- login válido e inválido;
- token caducado → acceso, sin bucle;
- sesión revocada;
- logout borra token;
- PWA instala en Android/iPhone;
- PWA actualiza tras despliegue;
- APK abre sin pantalla en blanco;
- primer arranque sin datos no muestra cifras inventadas;
- consola limpia y `/api/auth/me` correcto.

Gate: M00 PASS antes de tocar Home.

### M01 · Home Daily Desk

**Objetivo:** que el Home sea un visor real, no decorativo.

Casos mínimos:

- tareas, reuniones y vencidas coinciden con API;
- selector Today / This week / This month cambia datos y estado activo;
- hero/brief abre detalle;
- próxima reunión abre el evento correcto;
- Inbox muestra conectado/no conectado;
- Contracts muestra 0 o datos reales;
- tareas prioritarias abren Tareas;
- Revenue/Spend abren Finanzas y respetan etiqueta demo;
- aprobaciones abren Alertas;
- avatar abre el perfil propio;
- carga lenta, error de API y datos vacíos no dejan pantalla en blanco;
- consola y red limpias.

### M02 · Asistente

**Objetivo:** que el asistente sea útil, seguro y consistente en app y web.

Casos mínimos:

- idioma activo;
- contexto del ámbito correcto;
- no inventa datos;
- búsqueda web abierta y con fuentes;
- citas clicables;
- Markdown seguro y sin `**` literales;
- imágenes públicas cargan;
- foto del usuario se recibe y se lee;
- agendar con fecha/hora crea evento;
- agendar sin hora pregunta solo lo que falta;
- no envía invitaciones;
- error de red y timeout;
- inyección XSS;
- prompt injection en documento/web;
- uso de herramientas correcto;
- cambio de modelo no rompe tool calling.

### M03 · Tareas y calendario

**Objetivo:** que el trabajo pendiente y la agenda sean confiables.

Casos mínimos:

- lista abiertas/hechas/recordatorios;
- completar y persistir;
- crear tarea con empresa, fecha y prioridad;
- filtros Today/Week/Overdue/All;
- calendario día/semana/mes;
- festivos por país;
- evento creado desde asistente aparece sin duplicar;
- fecha inválida se rechaza;
- alcance por empresa.

### M04 · Inbox

**Objetivo:** convertir correo en trabajo sin enviar nada sin confirmación.

Casos mínimos:

- sin cuenta → conectar;
- conectar y probar IMAP;
- credencial cifrada e invisible;
- sincronización de lista y cuerpo;
- analizar mensaje;
- crear tarea;
- borrador marcado no enviado;
- planificar reunión;
- borrar/desconectar;
- aislamiento por empresa/usuario;
- ausencia de mensajes no debe mostrar datos falsos.

### M05 · Actas y grabación

**Objetivo:** grabar, transcribir y consultar sin perder contenido.

Casos mínimos:

- permiso de micrófono;
- grabar, pausar, detener;
- estado de transcripción;
- acta con número, resumen y transcripción;
- copiar texto;
- PDF;
- audio inválido;
- reintento;
- datos guardados y auditados.

### M06 · Fotos y gastos

**Objetivo:** que una foto se convierta en un gasto verificable.

Casos mínimos:

- cámara y galería;
- archivo grande/tipo inválido;
- OCR de recibo;
- importe, moneda, proveedor y fecha;
- confirmación antes de registrar;
- gasto visible en Finanzas;
- borrar foto;
- aislamiento por empresa;
- no registrar gasto sin confirmación.

### M07 · Personas, chat, alertas y perfil

**Objetivo:** colaboración y cuentas sin fugas.

Casos mínimos:

- listar/buscar personas del ámbito;
- ficha correcta;
- chat privado y equipo;
- alertas reales;
- perfil propio;
- cambio de foto;
- logout;
- sin acceso a otro usuario o empresa.

### M08 · Navegación, menú y calidad móvil

**Objetivo:** que la app se sienta app y no se rompa en móvil.

Casos mínimos:

- 4 iconos principales, tamaño táctil;
- Home/Photos/Record/Assistant;
- barra inferior deslizable hacia arriba;
- menú completo con 12 secciones;
- cierre del menú;
- atrás del sistema;
- 360/390/430 px, sin scroll horizontal;
- Safari/Chrome;
- offline shell y reconexión;
- consola limpia;
- accesibilidad y contraste.

## 6. Módulos del panel web

Cada módulo web se prueba con el mismo patrón:

1. acceso y rol;
2. estado vacío;
3. carga;
4. datos reales;
5. acción de escritura;
6. permisos;
7. consola/red;
8. respuesta móvil.

| Módulo | Casos críticos |
|---|---|
| M09 Acceso | login, 2FA, sesión, logout, revocación, roles |
| M10 Today | cifras vs API, selectores, cards, calendario, enlaces |
| M11 Asistente | mismos casos de M02 |
| M12 Personas | invitar, editar, membresías, scope, roles |
| M13 Actas/tareas | propuestas, aprobar/descartar, crear tarea, PDF |
| M14 Documentos/conectores | subir, secciones, mover, borrar, OAuth, secreto invisible |
| M15 Inbox | conectar, sync, cuerpo, acciones, borrador |
| M16 Work/Finance/Business | pipeline, contratos, productos, sistemas, gastos, demo |
| M17 Agents/Tools/Model | estado, permisos, configuración, auditoría, informe |
| M18 API auth | 401/403, token, rate limit, scope |
| M19 API datos | CRUD, archivos, docs, correo, eventos, auditoría |
| M20 Integraciones | LLM, web, IMAP, OAuth, OCR, calendario |
| M21 Seguridad | tenant, IDOR, XSS, SSRF, secretos, CSP, CSRF |
| M22 No funcional | carga, dispositivos, i18n, accesibilidad, offline |
| M23 Regresión | todos los P0 y flujos de ingresos/datos |

## 7. Revisión frontend y backend en cada módulo

### Frontend

- Estado inicial, vacío, carga y error.
- Botones/tarjetas con acción real, no muertos.
- Navegación y retorno.
- Formularios: validación, obligatorios, límites.
- Consola: cero errores.
- Red: endpoints esperados, 200 y payload correcto.
- Responsive y targets táctiles.
- Textos en inglés por defecto.
- Accesibilidad básica: foco, labels, contraste.
- No secretos en HTML, storage, consola o red.

### Backend

- Código HTTP correcto: 200, 201, 400, 401, 403, 404, 409, 429, 500 controlado.
- Esquema JSON estable.
- Autenticación y autorización en cada endpoint.
- Ámbito por empresa y usuario.
- Validación de entrada y límites.
- Escritura persistida y auditoría.
- Idempotencia cuando aplique.
- Errores sin stack ni secretos.
- Rendimiento y timeout.
- Migraciones sin pérdida de datos.

## 8. Seguridad

Casos obligatorios:

1. Acceso sin token a cada endpoint.
2. Token de un usuario contra datos de otro.
3. Cambio de IDs de tareas/actas/documentos/imágenes.
4. Usuario de empresa A contra empresa B.
5. Rol colaborador intentando finanzas/auditoría.
6. Auditor intentando escribir.
7. XSS en nombre, tarea, mensaje, documento y respuesta IA.
8. Prompt injection en documento y web.
9. SSRF contra localhost, IP privada, metadata y DNS rebinding.
10. Secretos de conectores invisibles para todos, incluso CEO.
11. Sesión revocada deja de funcionar.
12. 2FA y códigos de recuperación.
13. Rate limit y fuerza bruta.
14. CSP, HSTS, X-Frame-Options y cabeceras.
15. Borrado/exportación de datos y auditoría.

## 9. Modelo de IA y cambio de modelo

Antes de cambiar de modelo:

- baseline con `deepseek-chat` o modelo actual;
- registrar idioma, grounding, uso de herramientas, latencia y coste;
- ejecutar los mismos 20 prompts;
- no cambiar durante una tanda.

Después de cambiar a `deepseek-v4-pro`:

- `reasoning_effort: max`;
- `thinking` habilitado;
- devolver `reasoning_content` en tool calls;
- probar búsqueda web, agenda, gasto, documento y foto;
- comparar con baseline;
- si hay regresión, restaurar el modelo anterior.

## 10. Datos y evidencias

Cada ejecución debe guardar:

```text
qa/
  runs/2026-12-10T.../
    state.json
    app-home/
      report.md
      screenshot.png
      console.txt
      network.har
    app-assistant/
    ...
  defects.csv
```

Cada caso registra:

- ID;
- módulo;
- rol y empresa;
- pasos;
- resultado esperado;
- resultado real;
- PASS/FAIL/BLOCKED;
- captura o vídeo;
- request/response relevante;
- defecto asociado.

## 11. Ciclo automático de ejecución

La ejecución sigue una cola. No se salta un módulo.

```text
M00 PASS → M01 PASS → M02 PASS → ... → M23 PASS → entrega
```

Pseudocódigo del orquestador:

```bash
for module in $(cat qa/order.txt); do
  mark_running "$module"
  run_tests "$module" | tee "qa/runs/$RUN/$module/report.txt"
  if has_p0_or_p1_failure "$module"; then
    mark_fail "$module"
    create_defect "$module"
    fix_and_review "$module"
    rerun "$module"
  fi
  if ! is_pass "$module"; then
    block_next "$module"
    exit 1
  fi
  mark_pass "$module"
done
```

Reglas del ciclo:

- Un fallo P0/P1 detiene la cola.
- Se corrige, se revisa el código y se repite el módulo completo.
- Después se repiten los módulos que consumen ese componente.
- Un fallo P2 se documenta; no se ignora.
- Un módulo BLOCKED no se marca PASS.

## 12. Entregables

Al final de cada módulo:

- reporte del módulo;
- evidencias;
- defectos;
- decisión PASS/FAIL/BLOCKED;
- cambios de código y commits;
- regresiones ejecutadas.

Al final del sistema:

1. Plan de pruebas.
2. Catálogo de casos.
3. Reporte por módulo.
4. Registro de defectos y correcciones.
5. Evidencias de app y web.
6. Resultado de seguridad.
7. Comparación del modelo de IA.
8. Certificado de release.
9. Lista de riesgos residuales.
10. Instrucciones de rollback.

## 13. Criterio de certificación final

El sistema se entrega solo si:

- M00–M23 están en PASS;
- no hay P0/P1 abiertos;
- app y panel cargan sin errores;
- los roles no ven datos de otra empresa;
- las herramientas del asistente funcionan;
- las búsquedas web citan fuentes;
- no hay secretos expuestos;
- el modelo elegido pasó la regresión;
- los datos de prueba se restauraron;
- existe evidencia reproducible de cada módulo.

## 14. Estados actuales que no son fallos

- Inbox sin cuenta: debe mostrar conectar.
- Contratos en 0: debe mostrar 0 y acción.
- Finanzas demo: debe estar etiquetado.
- Tareas fuera del menú principal: debe ser accesible desde Home, Asistente y menú completo.
- Mail/contratos vacíos: nunca deben rellenarse con datos inventados.
