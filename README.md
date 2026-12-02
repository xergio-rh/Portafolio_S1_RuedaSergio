# Sergio Rueda — Software Developer Portfolio

Portafolio personal de **Sergio Andrés Rueda Hernández** (`@xergio-rh`), diseñado bajo una estética **monocromática oscura minimalista** con motor de animaciones cinéticas, arquitectura estática sin pasos de compilación y soporte bilingüe (**ES / EN**).

---

## Stack & Tecnologías

* **Core:** HTML5 semántico, CSS3, JavaScript (ES6+)
* **Estilos & Tipografía:** Tailwind CSS (CDN), `Space Grotesk` & `IBM Plex Mono`
* **Motion & Física:** GSAP 3 + ScrollTrigger + Lenis Smooth Scroll
* **Integraciones:**
  * **GitHub REST API** (`api.github.com/users/xergio-rh`) para conteo dinámico de repositorios públicos
  * **Web3Forms API** para envío asíncrono del formulario de contacto
  * **YouTube Embed** (cargado bajo demanda en modal según idioma activo)

---

## Características Principales

* **Sistema de Diseño Monocromático:** Fondo `#0d0d0d`, superficies `#141414`, bordes nítidos de `1px` (`#262626`) y alto contraste tipográfico.
* **Motor de Animaciones (GSAP + Lenis):**
  * Preloader cinematográfico (`00 → 100%`) con transición de cortina y entrada escalonada del Hero.
  * Smooth scroll con inercia (**Lenis**) y barra superior de progreso de lectura.
  * Tipografía cinética por carácter y efecto *text scramble* en títulos y hover.
  * Botones y textos magnéticos con física de resorte (*elastic*), además de cursor inteligente contextual en escritorio.
  * Tarjetas con inclinación 3D (*tilt*), parallax interno en imágenes y *scroll velocity skew*.
  * Marquee infinito reactivo a la dirección y velocidad del scroll.
* **Case Studies Interactivos:** Cada proyecto incluye un modal con desglose de **Problema**, **Arquitectura** y **Reto técnico**.
* **Paleta de Comandos (`Ctrl + K` / `Cmd + K`):** Navegación rápida por teclado (`↑`, `↓`, `Enter`, `Esc`) para saltar a secciones, abrir proyectos, reproducir el video o cambiar de idioma.
* **Internacionalización (`ES / EN`):** Traducción completa en tiempo real con persistencia en `localStorage` y actualización de `<html lang>`.
* **Accesibilidad:** Respeta `prefers-reduced-motion` y desactiva el cursor personalizado en dispositivos táctiles.

---

## Proyectos Incluidos

| # | Proyecto | Enfoque | Enlaces |
|---|---|---|---|
| **01** | **WorldTV Colombia** | Sitio comercial & e-commerce en producción | [Web](https://www.worldtv.com.co/) · [Repo](https://github.com/xergio-rh/World-TV-Page) |
| **02** | **Matrix & System Solver** | Motor matemático client-side y gráficas | [Demo](https://xergio-rh.github.io/Matrix-Calculator/) · [Repo](https://github.com/xergio-rh/Matrix-Calculator) |
| **03** | **Rinconada** | Plataforma web de cine/TV con CRUD completo | [Demo](https://xergio-rh.github.io/Rinconada/) · [Repo](https://github.com/xergio-rh/Rinconada) |
| **04** | **Gestor de Freelancers** | Flujos autónomos, contratos y módulo financiero | [Repo](https://github.com/xergio-rh/Gestor_de_Freelancer) |
| **05** | **F1 Interactive Simulator** | Simulador web conectado a API customizada | [GitHub](https://github.com/xergio-rh) |

---

## Estructura del Proyecto

```text
Portafolio_S1_RuedaSergio/
├── assets/
│   ├── f1-bg.jpg
│   ├── freelancers-bg.jpeg
│   ├── matrix-bg.JPG
│   ├── photo_me.jpeg
│   ├── rinconada-bg.JPG
│   └── worldtv-bg.jpg
├── scripts/
│   └── main.js          # i18n, Lenis, GSAP/ScrollTrigger, modales, ⌘K, Web3Forms y GitHub API
├── styles/
│   └── main.css         # Cursor custom, estados activos, máscaras de texto y ajustes GPU
├── index.html           # Estructura semántica, Tailwind config y metadatos SEO/OG
└── README.md
```

---

## Ejecución Local

Al ser un proyecto estático sin dependencias de build, puedes levantarlo con cualquier servidor HTTP local:

```bash
# Clonar el repositorio
git clone https://github.com/xergio-rh/Portafolio_S1_RuedaSergio.git
cd Portafolio_S1_RuedaSergio

# Opción 1: Python
python3 -m http.server 5500

# Opción 2: VS Code / Antigravity Live Server
# Clic derecho en index.html -> Open with Live Server
```

---

## Contacto

* **GitHub:** [github.com/xergio-rh](https://github.com/xergio-rh)
* **LinkedIn:** [Sergio Andrés Rueda Hernández](https://www.linkedin.com/in/sergio-andres-rueda-hernandez-bb3161377/)
* **Ubicación:** Bucaramanga, Colombia (UTC-5)

