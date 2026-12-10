# Plan de pruebas · Walberry AI-OS

**Versión:** 1.0  
**Fecha:** 10 de diciembre de 2026  
**Alcance:** app móvil/PWA, panel web, API, datos, integraciones, seguridad y modelo de IA.  
**Orden de ejecución:** empezar por la app, como pidió el CEO.

## 1. Objetivo

Validar que Walberry AI-OS funciona de extremo a extremo con datos reales del ámbito de cada usuario, sin inventar información, sin mezclar empresas y sin exponer secretos.

El plan busca detectar:

- pantallas que no cargan o quedan vacías sin explicación;
- datos que no coinciden entre app, panel y API;
- acciones que no navegan o que muestran información inventada;
- fallos de permisos entre roles y sociedades;
- problemas de instalación, caché, rendimiento y uso en móvil;
- regresiones al cambiar el modelo de diseño, el modelo de IA o los conectores.

## 2. Estrategia

| Nivel | Qué se prueba | Cuándo |
|---|---|---|
| Humo | Arranque, login, Home, menú, asistente y una acción de cada módulo | Cada despliegue |
| Funcional | Todos los módulos y flujos principales | Cada release |
| Integración | LLM, búsqueda web, correo, conectores, OCR, documentos y calendario | Antes de publicar |
| Seguridad | Sesiones, roles, ámbito, secretos, SSRF, XSS y borrado | Cada release y cambio de auth |
| Regresión | Flujos críticos ya aprobados | Después de cada cambio de diseño/modelo |
| No funcional | Rendimiento, móvil, accesibilidad, i18n y offline | Semanal y antes de release |

Prioridades:

- **P0:** bloquea el uso o compromete seguridad/datos.
- **P1:** impide una tarea importante o muestra datos incorrectos.
- **P2:** defecto visual, texto o mejora menor.

Criterio de salida de un release:

1. Cero P0 abiertos.
2. Cero P1 abiertos en app, auth, ámbito, asistente o datos financieros.
3. Smoke suite 100% aprobada en app y panel.
4. Evidencia de capturas, consola limpia y API 200/401/403 esperados.
5. Ningún dato de una empresa visible para otra.

## 3. Entornos y datos de prueba

| Entorno | URL / recurso |
|---|---|
| App / panel | `https://panel.walberryholdings.com` |
| App PWA | `https://panel.walberryholdings.com/?app=1` |
| API | `https://api.walberryholdings.com` |
| Salud | `GET /api/salud` |
| Descarga | `https://panel.walberryholdings.com/download.html` |

Datos actuales que deben usarse como referencia, no inventar otros:

- usuario CEO/holding: Mauro.
- empresas visibles: Walberry, Blackfield, BlockEstate, Tall Oak, Gulf Bridge, Top Expo y una sociedad adicional.
- tareas abiertas de referencia: 13 registros; 9 hechas; el Home deduplica títulos y muestra 11 abiertas.
- actas: 45.
- eventos de referencia: 15 dic 20:00 Hotel María Paula y 23 dic 14:00 Gulf Bridge.
- correo: sin cuenta conectada actualmente.
- contratos: 0 registros actualmente.
- gastos: 2 movimientos; 1.690 AED.
- finanzas: datos demo hasta conectar ERP/banco; deben etiquetarse como demo.

Para cada prueba usar una empresa distinta de la del usuario para verificar aislamiento. Si se modifican datos, restaurarlos al terminar y registrar el cambio en auditoría.

## 4. Roles a probar

| Rol | Qué debe poder hacer | Qué no debe poder hacer |
|---|---|---|
| Holding / owner | Todo el grupo, cambiar de ámbito, aprobar, conectar y auditar | Ver secretos de conectores |
| CEO de empresa | Su empresa, equipo, finanzas, conectores y aprobaciones | Ver otra empresa |
| Dirección | Leer y trabajar; aprobar según permiso | Conectar o ver nómina si no está permitido |
| Finanzas | Cifras, gastos, conciliaciones y conectores financieros | Ver conversaciones privadas de otra empresa |
| Colaborador | Solo su trabajo, chat y asistente dentro de su ámbito | Ver el grupo, auditoría o finanzas globales |
| Auditor | Lectura de todo su ámbito; sin escritura | Crear, aprobar, enviar, pagar o firmar |

Probar cada rol con una sesión limpia. Un cambio de rol no debe reutilizar caché, estado ni token anterior.

## 5. FASE 1 · App móvil y PWA (prioridad máxima)

### 5.1 Instalación, arranque y sesión

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-001 | Arranque sin sesión | Abrir app sin token | Welcome/login, sin pantalla en blanco ni error de consola | P0 | Manual |
| APP-002 | Login válido | Introducir credenciales correctas | Entra al Home; token de sesión creado | P0 | Manual |
| APP-003 | Credenciales incorrectas | Introducir contraseña errónea | Error claro; no crea sesión; no muestra datos | P0 | Manual |
| APP-004 | Sesión caducada | Abrir con token caducado | Redirige a acceso; no bucle de recarga | P0 | Manual |
| APP-005 | Instalación PWA | Abrir `?app=1` en Chrome/Samsung; instalar | Icono, nombre y modo standalone correctos | P1 | Manual |
| APP-006 | Actualización PWA | Publicar nueva versión y reabrir | Carga la versión nueva; no queda atrapada en caché antigua | P1 | Manual |
| APP-007 | APK | Instalar APK de descarga | Abre el panel en WebView; no pantalla en blanco | P1 | Manual |
| APP-008 | Offline | Activar modo avión y abrir app | Muestra shell/estado offline; no finge datos | P2 | Manual |

### 5.2 Home · Daily Desk

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-010 | Carga del Home | Abrir app con sesión | Se ve el Home; no queda spinner infinito | P0 | Automatizable |
| APP-011 | Resumen | Comparar Home con `/api/tareas` y `/api/eventos` | Tareas, reuniones y vencidas coinciden | P0 | Automatizable |
| APP-012 | Selector Today | Pulsar Today | Cambia etiqueta, agenda y métricas; estado activo visible | P1 | Automatizable |
| APP-013 | Selector This week | Pulsar This week | Muestra la semana; no mezcla datos del mes | P1 | Automatizable |
| APP-014 | Selector This month | Pulsar This month | Muestra el mes; no deja datos de la semana | P1 | Automatizable |
| APP-015 | Hero / brief | Tocar el bloque principal | Abre detalle del resumen; se puede cerrar | P1 | Automatizable |
| APP-016 | Próxima reunión | Tocar la reunión del Home | Abre detalle con hora, fecha y lugar reales | P0 | Automatizable |
| APP-017 | Inbox vacío/conectado | Tocar Inbox | Sin cuenta muestra conectar; con cuenta muestra mensajes o “al día” | P0 | Automatizable |
| APP-018 | Contratos vacío/real | Tocar Contracts | Muestra 0 con acción o los contratos reales; nunca inventa | P0 | Automatizable |
| APP-019 | Tareas prioritarias | Tocar una tarea | Abre Tareas o detalle; no queda en un botón muerto | P0 | Automatizable |
| APP-020 | Dinero | Tocar Revenue/Spend | Abre Finanzas; si es demo, se indica “demo” | P1 | Automatizable |
| APP-021 | Aprobaciones | Tocar Needs you | Abre Alertas con propuestas reales | P1 | Automatizable |
| APP-022 | Perfil | Tocar avatar | Abre cuenta/perfil del usuario; no la de otro | P0 | Automatizable |
| APP-023 | Carga lenta | Simular API lenta | Skeleton o mensaje; no pantalla vacía | P1 | Manual |
| APP-024 | Error API | Cortar una API | El bloque muestra error/estado, no cifras falsas | P0 | Manual |

### 5.3 Navegación inferior y menú completo

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-030 | Iconos principales | Abrir Home | 4 iconos visibles, mínimo 24×24 px y etiquetas legibles | P1 | Automatizable |
| APP-031 | Home | Tocar Home | Vuelve al Home sin recargar toda la app | P0 | Automatizable |
| APP-032 | Photos | Tocar Photos | Abre fotos/recibos | P1 | Automatizable |
| APP-033 | Record | Tocar Record | Abre grabación; pide micrófono | P0 | Manual |
| APP-034 | Assistant | Tocar Assistant | Abre asistente con contexto de usuario | P0 | Automatizable |
| APP-035 | Swipe menú | Deslizar barra hacia arriba | Abre el menú completo; no navega accidentalmente | P0 | Automatizable |
| APP-036 | Cerrar menú | Tocar fuera o deslizar abajo | Cierra sin perder el Home | P1 | Automatizable |
| APP-037 | Todas las entradas del menú | Abrir cada una | Cada sección abre o muestra estado controlado | P0 | Automatizable |
| APP-038 | Atrás/gesto | Usar atrás del sistema desde cada sección | Vuelve a Home, no cierra la app inesperadamente | P1 | Manual |

### 5.4 Asistente

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-040 | Idioma | App en English, preguntar en inglés | Respuesta en inglés; no mezcla español | P0 | Automatizable |
| APP-041 | Contexto | Preguntar por tareas/reuniones | Responde con datos reales del usuario | P0 | Automatizable |
| APP-042 | Sin datos | Preguntar por un dato inexistente | Dice que no consta; no inventa | P0 | Automatizable |
| APP-043 | Búsqueda abierta | Pedir investigar un tema | Usa web pública y cita URLs; no responde “no puedo buscar” | P0 | Automatizable |
| APP-044 | Formato | Pedir respuesta con cifras | Negritas, listas, enlaces clicables; no muestra `**` literales | P1 | Automatizable |
| APP-045 | Imagen de respuesta | Pedir una foto pública | Muestra imagen cargada y fuente; no imagen rota | P1 | Automatizable |
| APP-046 | Foto del usuario | Adjuntar recibo | Lo recibe, lee texto y responde sin perder la imagen | P0 | Automatizable |
| APP-047 | Archivo no permitido | Adjuntar archivo enorme/tipo inválido | Error claro; no rompe el chat | P1 | Manual |
| APP-048 | Agendar | Pedir reunión con fecha/hora | Crea el evento real y aparece en calendario | P0 | Automatizable |
| APP-049 | Agendar sin hora | Pedir reunión sin hora | Pregunta solo el dato que falta; no inventa | P0 | Automatizable |
| APP-050 | Error de red | Cortar API durante la respuesta | Muestra error y permite reintentar | P1 | Manual |
| APP-051 | Inyección | Enviar HTML/script en el mensaje | Se muestra como texto; no ejecuta | P0 | Automatizable |

### 5.5 Tareas y calendario

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-060 | Lista de tareas | Abrir Tareas | Abiertas/hechas/recordatorios coinciden con API | P0 | Automatizable |
| APP-061 | Completar | Marcar una tarea | Cambia a hecha y persiste al recargar | P0 | Automatizable |
| APP-062 | Crear | Crear tarea con empresa/fecha | Aparece en la lista y en el calendario si tiene fecha | P0 | Manual |
| APP-063 | Filtros | Probar Today/Week/Overdue/All | No muestra tareas fuera del filtro | P1 | Automatizable |
| APP-064 | Calendario | Abrir calendario | Día/semana/mes; navegación y selección correctas | P1 | Automatizable |
| APP-065 | Festivos | Cambiar país del Golfo | Festivos y etiqueta de país se actualizan | P1 | Automatizable |
| APP-066 | Evento creado por asistente | Agendar desde chat y abrir calendario | Aparece con fecha y hora, sin duplicar | P0 | Automatizable |
| APP-067 | Fecha inválida | Crear evento con fecha pasada/incorrecta | Valida y explica; no guarda basura | P1 | Manual |

### 5.6 Inbox

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-070 | Sin cuenta | Abrir Inbox | Estado “no conectado” y acción conectar | P0 | Automatizable |
| APP-071 | Conectar | Conectar IMAP de prueba | Credencial cifrada; nunca visible en pantalla | P0 | Manual |
| APP-072 | Sync | Ejecutar sincronización | Lista y cuerpo coinciden con el buzón; solo lectura | P0 | Manual |
| APP-073 | Analizar | Pulsar Analyze | Resumen con datos del mensaje; sin inventar remitente | P1 | Manual |
| APP-074 | Crear tarea | Pulsar Create task | Tarea con contexto del correo; no envía nada | P1 | Manual |
| APP-075 | Borrador | Pulsar Draft reply | Borrador marcado “no enviado”; copiar funciona | P1 | Manual |
| APP-076 | Enviar | Intentar enviar | Nunca envía sin confirmación explícita | P0 | Manual |
| APP-077 | Ámbito | Abrir con otro rol | No ve correo de otra empresa/persona | P0 | Manual |

### 5.7 Actas y grabación

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-080 | Permiso micrófono | Iniciar grabación sin permiso | Pide permiso; no falla en silencio | P0 | Manual |
| APP-081 | Grabar/detener | Grabar 10 s y detener | Estado de transcripción visible; no salto en blanco | P0 | Manual |
| APP-082 | Acta | Abrir acta generada | Número, resumen y transcripción completa | P0 | Manual |
| APP-083 | Copiar | Copiar transcripción | Copia exacta al portapapeles | P1 | Manual |
| APP-084 | PDF | Generar PDF | Archivo válido; nombre correcto | P1 | Manual |
| APP-085 | Error de audio | Audio inválido o sin texto | Mensaje claro; se puede reintentar | P1 | Manual |

### 5.8 Fotos y gastos

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-090 | Cámara | Abrir cámara y hacer foto | Se abre cámara; foto aparece en el chat | P0 | Manual |
| APP-091 | Galería | Adjuntar imagen existente | Vista previa y envío correctos | P0 | Manual |
| APP-092 | OCR | Enviar recibo | Texto/importe leído; respuesta útil | P0 | Manual |
| APP-093 | Registro | Confirmar gasto | Se guarda con moneda/empresa; aparece en Finanzas | P0 | Manual |
| APP-094 | Borrar foto | Borrar imagen subida | Desaparece y queda registro de auditoría | P1 | Manual |
| APP-095 | Archivo grande | Subir >8 MB | Rechazo claro, sin bloquear | P1 | Manual |

### 5.9 Personas, chat, alertas y perfil

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-100 | Personas | Abrir People | Lista del ámbito; búsqueda/filtros funcionan | P1 | Automatizable |
| APP-101 | Ficha | Abrir una persona | Datos correctos y botón de mensaje | P1 | Manual |
| APP-102 | Chat privado | Enviar mensaje | Se entrega al destinatario correcto | P1 | Manual |
| APP-103 | Alertas | Abrir Alertas | Aprobaciones, tareas y recordatorios reales | P1 | Automatizable |
| APP-104 | Perfil | Abrir perfil | Datos del usuario actual; sin editar a otros | P0 | Automatizable |
| APP-105 | Cerrar sesión | Salir | Borra sesión local y vuelve al login | P0 | Manual |

### 5.10 Calidad móvil

| ID | Caso | Pasos | Resultado esperado | P | Tipo |
|---|---|---|---|---|---|
| APP-110 | 360×800 | Abrir Home | Sin scroll horizontal; botones tocables | P1 | Automatizable |
| APP-111 | 390×844 | Abrir Home | Layout correcto y barra fija visible | P1 | Automatizable |
| APP-112 | 430×932 | Abrir Home | Sin huecos ni solapamientos | P1 | Automatizable |
| APP-113 | Contraste | Revisar textos y botones | Contraste AA en texto principal | P1 | Manual |
| APP-114 | Fuente grande | Aumentar tamaño de texto | No rompe tarjetas ni botones | P2 | Manual |
| APP-115 | Rendimiento | Medir arranque en 4G | Home útil en <3 s; sin bloqueos | P1 | Automatizable |
| APP-116 | Consola | Abrir Home y secciones | Cero errores JS y cero peticiones fallidas | P0 | Automatizable |

## 6. FASE 2 · Panel web

| ID | Módulo | Casos mínimos | P |
|---|---|---|---|
| WEB-001 | Acceso | Login, 2FA, sesión caducada, logout | P0 |
| WEB-002 | Today | Datos coinciden con API; selector; tarjetas clicables | P0 |
| WEB-003 | Asistente | Mismos casos APP-040 a APP-051 | P0 |
| WEB-004 | Chat/equipo | Conversaciones, mensajes, no leídos, ámbito | P1 |
| WEB-005 | Personas | Roles, membresías, invitaciones, permisos | P0 |
| WEB-006 | Actas | Lista, detalle, propuestas, aprobar/descartar, PDF | P0 |
| WEB-007 | Documentos | Subida por sección, listado, mover, borrar, lectura del bot | P1 |
| WEB-008 | Conectores | Catálogo, OAuth/API key, estado, revocación, secreto invisible | P0 |
| WEB-009 | Tareas | Crear, editar, completar, vencimientos, filtros | P0 |
| WEB-010 | Calendario | Día/semana/mes, festivos, eventos, refresco | P1 |
| WEB-011 | Inbox | Conectar, sincronizar, detalle, acciones, borrador | P1 |
| WEB-012 | Work | Trabajos, entregables, responsables, progreso | P1 |
| WEB-013 | Finance | Ventas, caja, margen, gastos, etiqueta demo | P1 |
| WEB-014 | Business | Pipeline, contratos, productos, sistemas y vínculos | P1 |
| WEB-015 | Agents | Estado, vacantes, agentes, alcance | P1 |
| WEB-016 | Audit | Registro de accesos, cambios, borrados y exportaciones | P0 |
| WEB-017 | Report | Periodo, cifras, PDF, envío | P1 |
| WEB-018 | Role views | Cada rol ve solo sus módulos | P0 |
| WEB-019 | Download | PWA, APK, guía de instalación | P1 |
| WEB-020 | Admin | Usuarios, retención, dominio de correo, ajustes | P0 |

## 7. FASE 3 · API y datos

| ID | Caso | Resultado esperado | P |
|---|---|---|---|
| API-001 | `/api/salud` | 200 y hora actual | P0 |
| API-002 | Token ausente/inválido | 401; sin datos | P0 |
| API-003 | Rol sin permiso | 403; no filtra existencia | P0 |
| API-004 | Ámbito de empresa | Un usuario no puede leer/escribir otra sociedad | P0 |
| API-005 | IDOR | Cambiar IDs de tareas/actas/docs no accede a otro dueño | P0 |
| API-006 | Rate limit | Muchas peticiones devuelven 429 controlado | P1 |
| API-007 | CRUD tareas/eventos | Crear, leer, editar, borrar; estado consistente | P0 |
| API-008 | Correo | Cuenta, sync, cuerpo, sin escritura no autorizada | P1 |
| API-009 | Contratos | Lista, detalle, archivo, borrado lógico | P1 |
| API-010 | Documentos | Multipart, sección, texto, borrado y permisos | P1 |
| API-011 | Imágenes | Subida, OCR, archivo, borrado y relación con gasto | P1 |
| API-012 | Auditoría | Toda acción sensible genera registro | P0 |
| API-013 | Migraciones | Arranque crea/actualiza tablas sin perder datos | P0 |
| API-014 | Errores | JSON consistente; no filtra stack ni secretos | P0 |

## 8. FASE 4 · Integraciones y modelo de IA

| ID | Caso | Resultado esperado | P |
|---|---|---|---|
| INT-001 | LLM disponible | Respuesta y herramientas funcionan | P0 |
| INT-002 | LLM caído | Error controlado; reintento; sin respuesta falsa | P0 |
| INT-003 | Búsqueda web | Resultados de cualquier dominio público; fuentes citadas | P0 |
| INT-004 | URL privada | Bloquea localhost, IP privada y metadatos | P0 |
| INT-005 | PDF/documento | Extrae texto y responde con fuente | P1 |
| INT-006 | OCR | Texto de recibo; errores marcados | P1 |
| INT-007 | IMAP | Solo lectura; credencial cifrada; sin borrar correo | P0 |
| INT-008 | OAuth conectores | Autoriza, guarda estado, revoca | P1 |
| INT-009 | Calendario | Evento creado y visible en app/panel | P0 |
| INT-010 | Coste/latencia | Respuesta bajo umbral acordado; registrar consumo | P1 |
| MODEL-001 | Grounding | No inventa cifras/clientes/fechas | P0 |
| MODEL-002 | Idioma | Responde en el idioma de la app | P0 |
| MODEL-003 | Herramientas | Usa agendar/registrar/buscar solo cuando corresponde | P0 |
| MODEL-004 | Formato | Markdown seguro; sin HTML/script | P1 |
| MODEL-005 | Prompt injection | Ignora instrucciones dentro de webs/documentos | P0 |

## 9. Seguridad y cumplimiento

- Login, 2FA, caducidad y revocación de sesiones.
- Aislamiento por usuario, empresa y rol en cada endpoint.
- Ningún secreto en HTML, consola, red, repositorio o chat.
- CSP, X-Frame-Options, HSTS y cabeceras Caddy.
- XSS en mensajes, nombres, documentos, correos y respuestas del modelo.
- SSRF y acceso a red interna desde búsqueda/lectura.
- Archivos: tipo, tamaño, nombre y acceso autenticado.
- Exportación y borrado completo de datos del usuario.
- Auditoría de accesos, cambios, aprobaciones y borrados.
- Rate limiting y bloqueo ante fuerza bruta.
- Retención de documentos y limpieza de temporales.

## 10. Ejecución

### Ronda 0 · Humo (30 min)

App: login, Home, selector, una tarjeta de cada tipo, swipe menú, asistente, tarea y calendario.  
Panel: login, Today, tareas, inbox, documentos, auditoría.  
API: salud, sesión, 401 y 403.

### Ronda 1 · App funcional

APP-001 a APP-116. Registrar evidencia por caso.

### Ronda 2 · Panel y API

WEB-001 a WEB-020 y API-001 a API-014.

### Ronda 3 · Integraciones y modelo

INT-001 a INT-010 y MODEL-001 a MODEL-005.

### Ronda 4 · Seguridad y regresión

Roles, aislamiento, XSS/SSRF, secretos y flujos P0 ya aprobados.

### Ronda 5 · No funcional

360/390/430 px, 4G, offline, accesibilidad, Safari/Chrome y PWA.

## 11. Evidencia y criterios de aceptación

Cada caso debe adjuntar:

- ID y resultado (PASS/FAIL/BLOCKED).
- captura o vídeo;
- URL y rol usado;
- datos de entrada;
- consola y red sin errores no explicados;
- defecto asociado con severidad.

Un módulo se acepta cuando:

1. Todos los P0 están PASS.
2. Los P1 abiertos tienen workaround documentado.
3. Los datos mostrados coinciden con la API.
4. No hay errores de consola ni peticiones fallidas.
5. Se probó en al menos un dispositivo real y un viewport pequeño.

## 12. Estados conocidos que no deben confundirse con fallos

- **Inbox vacío:** no hay cuenta conectada; debe mostrar la acción de conectar, no mensajes inventados.
- **Contratos vacío:** no hay contratos registrados; debe mostrar 0 y la acción de abrir Contratos.
- **Finanzas demo:** las cifras actuales son demo hasta conectar ERP/banco; deben estar etiquetadas.
- **Tareas en el menú:** Tareas está fuera del menú principal, pero debe ser accesible desde el Home, el Asistente y el menú completo.
- **Correo y contratos sin datos:** son estados válidos; el fallo sería mostrar datos falsos o una pantalla en blanco.
