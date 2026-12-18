# BMN — Laboratorio Clínico Betty Mercado Niebles

Sitio web oficial del **Laboratorio Clínico Betty Mercado Niebles (BMN)**, un laboratorio clínico ubicado en el Centro Histórico de Santa Marta, Colombia, con más de 35 años de experiencia en exámenes de laboratorio, chequeos médicos y pruebas especiales.

 **Sitio en producción:** [https://bmn.com.co](https://bmn.com.co)

El sitio también aloja la página de **Sheq — Salud Ocupacional Integral**, la línea de asesoría empresarial en SG-SST, PESV e ISO.

---

## ¿Qué ofrece el sitio?

- **Inicio:** presentación del laboratorio, razones para elegirlo, servicios destacados, reseñas de pacientes y preguntas frecuentes.
- **Servicios:** portafolio completo con fichas interactivas (modal) que detallan los exámenes incluidos, precios y un botón para agendar por WhatsApp.
- **Resultados en línea:** acceso directo al portal de resultados del laboratorio.
- **Nosotros:** historia, misión, visión, política de calidad y equipo profesional.
- **Sede:** ubicación, mapa de Google, horarios y canales de contacto.
- **Preguntas frecuentes:** respuestas sobre citas, resultados, ubicación y exámenes, con datos estructurados para buscadores.
- **Sheq — Salud Ocupacional Integral:** página con identidad visual propia para los servicios de asesoría empresarial.

### Servicios de laboratorio clínico

Chequeo General, Chequeo de Riñones, Chequeo BMN, Chequeo del Hombre, Chequeo del Hígado, Chequeo del Adulto Mayor, Perfil 20, Perfil M, Sexo Seguro, Prueba de Diabetes y Fit Check, además de pruebas genéticas BRCA1/BRCA2 y exámenes de laboratorio generales.

---

## Stack técnico

| Tecnología | Uso |
| :--- | :--- |
| [Astro 7](https://astro.build) | Framework de sitio estático y enrutamiento |
| [Tailwind CSS 4](https://tailwindcss.com) | Utilidades de estilos vía plugin de Vite |
| TypeScript | Tipado de datos de servicios, SEO y FAQ |
| CSS con tokens | Paleta y tipografías propias del laboratorio (Rubik, Roboto, DM Mono, Patua One) |
| Font Awesome 6 + Tabler Icons | Iconografía (vía CDN) |
| Schema.org (JSON-LD) | Datos estructurados de negocio, servicios, FAQ y migas de pan |

Requiere **Node.js ≥ 22.23.4** y **pnpm**.

---

## Estructura del proyecto

```text
/
├── public/
│   ├── favicon.png
│   ├── llms.txt            # Resumen del sitio para asistentes de IA
│   └── robots.txt          # Indexación y sitemap
├── src/
│   ├── assets/
│   │   ├── sheq/           # Imágenes de Sheq
│   │   └── webp/           # Imágenes optimizadas del laboratorio
│   ├── components/         # Header, footer, banner, modal, carrusel, FAQ, reseñas…
│   ├── data/
│   │   ├── faq.ts          # Preguntas frecuentes
│   │   └── seo.ts          # Datos del negocio, schemas JSON-LD y sitemap
│   ├── layouts/
│   │   └── Layout.astro    # Metadatos, Open Graph, JSON-LD y estructura base
│   ├── pages/
│   │   ├── index.astro
│   │   ├── servicios.astro
│   │   ├── nosotros.astro
│   │   ├── sede.astro
│   │   ├── preguntasFrecuentes.astro
│   │   ├── sheq.astro
│   │   └── sitemap.xml.ts  # Sitemap generado en el build
│   ├── scripts/
│   │   ├── servicios.ts    # Datos de servicios, precios y enlaces de WhatsApp
│   │   ├── modal.ts        # Lógica de las fichas de servicio
│   │   ├── menu.ts         # Navegación móvil
│   │   └── loader.ts       # Pantalla de carga
│   └── styles/
│       └── global.css      # Tokens de color, tipografía y estilos base
├── astro.config.mjs
└── package.json
```

---

## Rutas

| Ruta | Contenido |
| :--- | :--- |
| `/` | Página de inicio |
| `/servicios` | Portafolio de exámenes y chequeos |
| `/nosotros` | Historia, misión, visión y equipo |
| `/sede` | Ubicación, horarios y contacto |
| `/preguntasFrecuentes` | Preguntas frecuentes |
| `/sheq` | Sheq — Salud Ocupacional Integral |
| `/sitemap.xml` | Sitemap generado automáticamente |

Las URLs antiguas del sitio en PHP redirigen a las nuevas rutas:

`/index.php` → `/` · `/Servicios.php` → `/servicios` · `/Nosotros.php` → `/nosotros` · `/Sheq.php` → `/sheq`

---

## Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando | Acción |
| :--- | :--- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Genera el sitio de producción en `./dist/` |
| `pnpm preview` | Previsualiza el build antes de desplegar |
| `pnpm astro ...` | Ejecuta comandos del CLI de Astro |

Para el servidor de desarrollo en segundo plano:

```sh
pnpm astro dev --background
pnpm astro dev status
pnpm astro dev logs
pnpm astro dev stop
```

---

## SEO y accesibilidad

- Metadatos por página: título, descripción, canonical, Open Graph y Twitter Cards.
- JSON-LD de `LocalBusiness`/`DiagnosticLab`, `WebSite`, `BreadcrumbList`, `FAQPage`, `ItemList` de servicios y `Organization` para Sheq.
- `sitemap.xml` y `robots.txt` con apertura explícita a buscadores y asistentes de IA (GPTBot, ClaudeBot, PerplexityBot, etc.).
- `llms.txt` con un resumen estructurado del negocio para modelos de lenguaje.
- HTML semántico, `alt` descriptivos, foco visible y navegación por teclado.

---

## Edición de contenido

- **Servicios, precios y mensajes de WhatsApp:** `src/scripts/servicios.ts`
- **Datos del negocio, horarios, redes y schemas:** `src/data/seo.ts`
- **Preguntas frecuentes:** `src/data/faq.ts`
- **Imágenes:** `src/assets/webp/` (BMN) y `src/assets/sheq/` (Sheq)
- **Colores y tipografías:** tokens en `src/styles/global.css`

---

## Contacto

- **Dirección:** Calle 21 # 3-73, Centro Histórico, Santa Marta, Magdalena, Colombia
- **Teléfono:** +57 605 421 6795
- **WhatsApp:** +57 300 889 7527
- **Correo:** bettymerlab2011@hotmail.com
- **Horario:** lunes a viernes 7:00 a.m.–12:00 m. y 2:30 p.m.–5:00 p.m.; sábados 8:00 a.m.–12:00 m.
- **Redes:** [Facebook](https://www.facebook.com/bmnlaboratorioclinico) · [Instagram](https://www.instagram.com/bmnlaboratorio/)

---

## Despliegue

El sitio se genera como contenido estático. Ejecuta `pnpm build` y publica el contenido de `dist/` en el hosting de tu preferencia (Netlify, Vercel, Cloudflare Pages, servidor propio, etc.).

---

