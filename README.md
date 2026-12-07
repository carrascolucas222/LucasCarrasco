# Lucas Carrasco — Actor Portfolio (Cine & Teatro)

Portfolio web editorial diseñado para **Lucas Carrasco**, actor emergente de cine y teatro. Concebido con una estética oscura cinematográfica (*noir studio / warm celluloid*), sobria y elegante, orientada a directores de casting, representantes y productoras.

> **Estado actual: Privado (Preview).** El sitio incluye `<meta name="robots" content="noindex, nofollow">` y `robots.txt` (`Disallow: /`) para evitar que aparezca en buscadores hasta el lanzamiento público.

---

## Estructura del proyecto

```text
LucasCarrasco/
├── index.html                           # Página principal semántica
├── robots.txt                           # Bloqueo de indexación mientras es privado
├── css/
│   └── styles.css                       # Sistema de diseño editorial + hoja de impresión (Comp Card)
├── js/
│   ├── profile-data.js                  # ARCHIVO CENTRAL DE EDICIÓN (bio, DOB 22/12/2002, Barcelona, CV, escenas, CAT/ES/EN)
│   └── main.js                          # Enrutador por páginas separadas, reproductor cinema, lightbox HD e idioma (CAT/ES/EN)
└── assets/
    └── media/
        ├── photos/                      # 6 retratos de estudio corregidos de EXIF y optimizados para web
        └── video/
            ├── videobook-najwa-y-lucas.mp4  # H.264 1080p + AAC (web-ready, faststart)
            └── videobook-poster.jpg         # Fotograma de portada 1920x1080
```

## Cómo personalizar los datos de Lucas

Todos los textos, ficha técnica, créditos, formación, escenas y enlaces están centralizados en **[`js/profile-data.js`](js/profile-data.js)** (en catalán, español e inglés):

1. **Contacto y redes (`meta`)**: sustituye `email`, `phone`, `location`, `instagram`, `imdb` y `vimeo`.
2. **Biografía y ficha técnica (`i18n.es.profile` / `i18n.en.profile`)**: ajusta estatura, edad actoral, idiomas, habilidades y biografía.
3. **Trayectoria y formación (`credits`)**: reemplaza las entradas de plantilla marcadas con `[Editar ...]` con las obras de teatro, cortos y escuelas reales de Lucas.
4. **Nuevas escenas de Videobook (`scenes`)**: añade nuevos `.mp4` en `assets/media/video/` y actívalos cambiando `available: true` y `videoSrc`.

## Previsualización local

Por ser un sitio estático puro (HTML5 + CSS3 + Vanilla JS, sin dependencias de build), puedes previsualizarlo localmente con un servidor HTTP simple:

```powershell
python -m http.server 8080
```

Y abrir `http://localhost:8080` en tu navegador.

## Cómo hacerlo público cuando esté listo

1. En `index.html`, elimina la línea `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />`.
2. En `robots.txt`, cambia `Disallow: /` por `Allow: /`.
3. En `js/profile-data.js`, actualiza el texto del badge del footer si lo deseas.
4. Publica en un dominio propio (`lucascarrasco.com`) mediante **Cloudflare Pages**, **Netlify**, **Vercel** o **GitHub Pages**.
