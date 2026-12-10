# RAZON-V4-001 · Prueba de razonamiento con DeepSeek V4 Pro

**Fecha:** 10 de diciembre de 2026
**Modelo:** `deepseek-v4-pro` · razonamiento `xhigh` (máximo)
**Resultado:** **PASS**

## Objetivo

Medir razonamiento real del modelo sobre un escenario operativo, sin limitarse a un eco.

## Entrada

Contexto verificado en QA: sistema operativo (67/67 checks), con 5 limitaciones reales pendientes (correo IMAP sin cuenta, OAuth/ERP/banco sin credenciales, 2FA inactivo, instalación física y micrófono no probados, sesión del agente con modelo previo).

## Tarea

- Identificar los 3 riesgos residuales más importantes.
- Ordenarlos de mayor a menor gravedad.
- Proponer una mitigación concreta por riesgo.
- No inventar cifras ni clientes.

## Resultado del modelo

1. **2FA inactivo — Alta.** Compromete todos los datos con una sola contraseña.
   *Mitigación:* activar TOTP obligatorio para administradores antes de operar con datos reales.
2. **OAuth/ERP/banco sin credenciales — Alta.** Integraciones críticas de facturación y tesorería sin prueba E2E.
   *Mitigación:* credenciales sandbox y validación completa en entorno de pruebas antes de producción.
3. **Instalación física de APK/PWA y micrófono no probados — Media.** Riesgo de bloqueo en el despliegue real.
   *Mitigación:* instalar en dispositivo físico, probar instalación y micrófono real, y documentar.

## Verificación automática

- 3 riesgos emitidos: **sí**
- Severidad presente en cada uno: **sí** (Alta, Alta, Media)
- Mitigación en cada uno: **sí**
- Riesgos dentro de las limitaciones conocidas: **sí**
- Respuesta en español: **sí**
- Cifras/clientes inventados: **no**
