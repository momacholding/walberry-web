# Walberry — web institucional

Sitio de una sola página para **Walberry, Family Office Holding Group**.
HTML y CSS propios, sin dependencias ni build. Se abre directamente o se sirve como estático.

## Estructura

```
.
├── index.html            Documento único: estilos y scripts en línea
├── assets/
│   ├── img/
│   │   ├── hero-londres.jpg   Fondo de portada (skyline de Londres)
│   │   ├── hero-londres.svg   Fuente vectorial del fondo, editable
│   │   ├── logo.png           Logo de la marca (también incrustado en el HTML)
│   │   └── ph-*.jpg, ph1-5    Imágenes de recurso, pendientes de sustituir
│   └── fonts/                 Archivos de tipografía con licencia
├── .gitignore
└── README.md
```

## Instalación móvil

La app interna Walberry AI-OS se instala como PWA, sin APK y sin ajustes de seguridad. Guía completa: [MOBILE_INSTALL.md](MOBILE_INSTALL.md).

## Ver en local

Abre `index.html` en el navegador, o levanta un servidor estático:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Portada

El fondo alterna seis ciudades cada 3 s con un desvanecimiento de 1,8 s.
Londres va primera. Las cinco restantes se cargan después del `load`, así que
no retrasan la primera pintura. Con `prefers-reduced-motion` activo no rota.

## Publicar en GitHub Pages

1. Crea el repositorio y sube el contenido:
   ```bash
   git remote add origin git@github.com:USUARIO/walberry-web.git
   git branch -M main
   git push -u origin main
   ```
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. El sitio queda en `https://USUARIO.github.io/walberry-web/`.

Para dominio propio: añade un archivo `CNAME` con el dominio y configura el DNS
(registro `A` a las IP de GitHub Pages, o `CNAME` a `USUARIO.github.io`).

## Tipografía

El sistema de Mubadala usa **Interstate** (latino) y **DinarOne / GE Dinar** (árabe).
Son tipografías comerciales y **no se incluyen en este repositorio**: sus licencias
no permiten redistribuirlas.

Para activarlas, coloca los archivos con licencia en `assets/fonts/`:

```
Interstate-Light.woff2
Interstate-Regular.woff2
Interstate-Bold.woff2
DinarOne-Regular.woff2
```

`index.html` ya declara las caras `@font-face` y las usará automáticamente.
Sin esos archivos, el sitio cae a la alternativa del sistema
(`Inter → Helvetica Neue → Arial → Noto Sans`).

## Paleta

| Color | Hex |
|---|---|
| Verde profundo | `#1F4A3F` |
| Azul tinta | `#112A46` |
| Oro viejo | `#A8894F` |
| Vino | `#7B2D3A` |
| Azul medio | `#2D5F8B` |
| Arena | `#D9C3A5` |
| Marfil | `#F6F3EC` |
| Grafito | `#171717` |

## Pendiente antes de publicar

- [ ] Sustituir las imágenes de recurso (`ph-*.jpg`, `ph1-5.jpg`) por fotografía aprobada.
- [ ] Retrato del fundador y su biografía.
- [ ] Vídeo institucional (archivo o enlace).
- [ ] Listado de compañías de la cartera, con autorización para publicarlo.
- [ ] Licencias de Interstate y DinarOne.
- [ ] Sustituir los enlaces marcados como *prototipo* por las páginas interiores.

## Estado

Prototipo de portada para revisión. No publicar sin aprobación del cliente.

Contacto: info@walberryholdings.com
