# Instalación móvil de Walberry AI-OS

## Solución recomendada: instalar la PWA

No usa APK, no requiere Auto Blocker, no requiere ajustes de seguridad y no depende de la versión de Android o iOS.

### Android
1. Abrir en **Chrome** (o Samsung Internet/Edge):
   `https://panel.walberryholdings.com/`
2. Iniciar sesión.
3. En Chrome: menú **⋮ → Instalar aplicación**.
   En Samsung Internet: menú **☰ → Añadir a pantalla de inicio**.
4. Confirmar. El icono abre Walberry a pantalla completa.

### iPhone / iPad
1. Abrir en **Safari**:
   `https://panel.walberryholdings.com/`
2. Iniciar sesión.
3. **Compartir → Añadir a pantalla de inicio**.
4. Confirmar.

La PWA conserva la sesión, usa el mismo panel y no pasa por el instalador de paquetes de Android.

## Si no aparece “Instalar aplicación”
- Comprobar que la URL es HTTPS y que no se está dentro de Telegram, WhatsApp, Instagram o el navegador interno de Google.
- Abrir el enlace en Chrome.
- En Chrome: menú **⋮ → Añadir a pantalla de inicio**.
- Recargar una vez después de abrir el panel; Chrome necesita registrar el service worker y el manifiesto.

## APK: solo como último recurso
El APK no es la vía recomendada. Android no permite instalar silenciosamente una app fuera de Play Store; siempre hay que autorizar la fuente y, en Samsung One UI 6.1, desactivar temporalmente **Auto Blocker**.

Si se usa el APK:
1. Ajustes → Seguridad y privacidad → **Auto Blocker** → desactivar temporalmente.
2. Ajustes → Aplicaciones → Acceso especial → **Instalar apps desconocidas** → Chrome → permitir.
3. Descargar `walberry-s23.apk`:
   `https://api.walberryholdings.com/download/walberry-s23.apk`
4. Abrir el APK e instalar.
5. Volver a activar Auto Blocker.

El APK de respaldo:
- Paquete: `com.walberryholdings.app`
- Versión: 1.0.6
- Android mínimo: 5
- Tamaño: 1.551.032 bytes
- Firma: v1 + v2 + v3

## Por qué no existe una instalación APK de cero acciones
Android y Samsung bloquean por diseño la instalación silenciosa de paquetes descargados de Internet. Solo hay instalación sin intervención mediante:
- Google Play (interno o público), o
- MDM / Android Enterprise en dispositivos gestionados.

Para Apple, la instalación nativa sin intervención requiere App Store, TestFlight, Apple Business Manager o MDM. Un archivo `.ipa` suelto no se instala.

## Errores frecuentes en Samsung
- **“Se produjo un error durante el análisis del paquete”**: APK antiguo o descarga incompleta. Borrar el archivo y descargar de nuevo.
- **Auto Blocker**: bloqueará el APK aunque sea válido. Usar la PWA o desactivarlo temporalmente.
- **Play Protect**: elegir “Instalar de todos modos” solo si se confía en el archivo.
- **Dos iconos**: desinstalar la versión TWA anterior; la app actual usa `com.walberryholdings.app`.
