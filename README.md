# Dela Flowers — Artesanía Amigurumi & Tienda Digital

Concepto de tienda digital y escaparate visual para **Dela Flowers**, una marca dedicada a la creación artesanal de **amigurumis** hechos a mano. El sitio está diseñado para transmitir calidez visual, presentar el arte detrás de cada tejido y facilitar la exploración de creaciones personalizadas y colecciones.

[![Demo en vivo](https://img.shields.io/badge/Demo-dela--flowers.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://dela-flowers.vercel.app/)
[![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## Tabla de contenidos

- [Vista previa](#vista-previa)
- [Características principales](#características-principales)
- [Secciones y estructura del sitio](#secciones-y-estructura-del-sitio)
- [Servicios destacados](#servicios-destacados)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución local](#instalación-y-ejecución-local)
- [Autor](#autor)

---

## Vista previa

- **Sitio en vivo:** [https://dela-flowers.vercel.app/](https://dela-flowers.vercel.app/)
- **Portafolio:** [https://jpbyte.vercel.app/es/](https://jpbyte.vercel.app/es/)

![Vista previa de Dela Flowers](./public/preview.png)

---

## Características principales

- **Identidad visual artesanal:** Estética suave y cercana pensada para resaltar el trabajo hecho a mano y el valor emocional de cada pieza.
- **Navegación fluida multipágina:** Accesos directos entre la página principal, historia de la marca (*Acerca*), catálogo visual (*Galería*) y oferta de servicios.
- **Diseño 100% adaptable (*Responsive*):** Menú adaptado a escritorio y dispositivos móviles, con grillas de tarjetas flexibles.
- **Rendimiento optimizado:** Combinación de **Astro** para carga estática veloz junto con componentes interactivos en **React** y estilos utilitarios en **Tailwind CSS**.

---

## Secciones y estructura del sitio

1. **Inicio / Hero:** Introducción a *Dela Flowers - Artesanía Amigurumi* y propuesta de valor enfocada en piezas únicas y regalos personalizados.
2. **Acerca de los Amigurumis (`/acerca`):** Explicación del arte tradicional japonés del tejido 3D y el proceso artesanal detrás de la marca.
3. **Servicios (`/#Services`):** Presentación de las líneas principales de creación y pedidos.
4. **Experiencia y calidad:** Pilares de elaboración (*Arte Amigurumi*, *Artesanía hecha a mano* y *Atención a los detalles*).
5. **Galería (`/galeria`):** Vitrina visual para explorar los distintos diseños y piezas tejidas.
6. **Opiniones de clientes:** Reseñas reales sobre pedidos personalizados (como pulpos y ballenas tejidas) y regalos.
7. **Pie de página y contacto:** Enlaces sociales y acceso directo para envío de correo.

---

## Servicios destacados

| Servicio | Enfoque |
| :--- | :--- |
| **Creación personalizada** | Diseño y tejido de piezas únicas hechas a medida según la idea del cliente. |
| **Amigurumis suaves** | Colección de peluches tejidos a mano ideales para decorar o regalar. |
| **Regalos únicos** | Piezas artesanales pensadas como obsequios especiales y duraderos. |

---

## Stack tecnológico

- **Framework principal:** Astro
- **Componentes UI:** React
- **Estilos:** Tailwind CSS
- **Lenguajes:** JavaScript, HTML5, CSS3
- **Despliegue:** Vercel

---

## Estructura del proyecto

```text
.
├── public/
│   └── IMGS/
│       ├── Clients/
│       └── Services/
├── src/
│   ├── components/
│   ├── layouts/
│   └── pages/
│       ├── index.astro
│       ├── acerca.astro
│       └── galeria.astro
├── astro.config.mjs
├── package.json
└── tailwind.config.mjs
