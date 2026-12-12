# Renacimiento · Museo Virtual

Página web interactiva sobre el Renacimiento, desarrollada para el curso de **Historia de la Cultura**.

![Pantalla de inicio](docs/capturas/inicio.jpg)

## Contenido

| N.º | Sección | Qué se puede hacer |
| --- | --- | --- |
| I | Introducción | Leer la presentación del tema |
| II | Entorno del Renacimiento | Explorar maquetas 3D de Florencia y Roma, con ciclo de día y noche |
| III | Causas del Renacimiento | Descubrir las causas internas y externas en los objetos de una mesa |
| IV | Aportes y cambios | Abrir los artículos de un periódico de época |
| V | Novedades y descubrimientos | Recorrer una línea de tiempo, de la imprenta a la pólvora |
| VI | Personajes relevantes | Visitar una galería 3D con ocho personajes y *La última cena* |
| VII | Consecuencias en su época | Comparar el antes y el después en un libro cuyas páginas se queman |
| VIII | Influencia en Occidente y Arequipa | Seguir la difusión del Renacimiento en un mapa hasta llegar a Arequipa |
| IX | Conclusiones | Leer el cierre del trabajo |

Las referencias bibliográficas están al final de la página.

## Capturas

### Portada

![Carátula con los datos del curso y los integrantes](docs/capturas/portada.jpg)

### Maquetas 3D de Florencia y Roma

| Florencia | Roma |
| --- | --- |
| ![Maqueta 3D de Florencia](docs/capturas/maqueta-florencia.jpg) | ![Maqueta 3D de Roma](docs/capturas/maqueta-roma.jpg) |

![Ficha de la Basílica de San Pedro y la Capilla Sixtina](docs/capturas/maqueta-ficha.jpg)

### Galería de personajes

| Vista general | Ficha de un personaje |
| --- | --- |
| ![Galería 3D del museo](docs/capturas/museo.jpg) | ![Ficha de Leonardo da Vinci](docs/capturas/museo-personaje.jpg) |

### Secciones interactivas

| Causas | Aportes |
| --- | --- |
| ![Objetos sobre una mesa de madera](docs/capturas/causas.jpg) | ![Portada del periódico](docs/capturas/aportes.jpg) |

| Descubrimientos | Consecuencias |
| --- | --- |
| ![Línea de tiempo con la imprenta](docs/capturas/descubrimientos.jpg) | ![Libro con una página quemándose](docs/capturas/consecuencias.jpg) |

![Mapa de la difusión del Renacimiento](docs/capturas/influencia.jpg)

## Tecnologías

| Tecnología | Uso en el proyecto |
| --- | --- |
| [React 19](https://react.dev) | Interfaz y componentes |
| [TypeScript](https://www.typescriptlang.org) | Tipado del código |
| [Vite](https://vite.dev) | Servidor de desarrollo y compilación |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos, junto con CSS propio |
| [Three.js](https://threejs.org) | Gráficos 3D |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | Escenas de Three.js como componentes de React |
| [Drei](https://drei.docs.pmnd.rs) | Carga de modelos, controles de cámara y marcadores 3D |
| [Motion](https://motion.dev) | Animaciones y transiciones |
| [Lucide](https://lucide.dev) | Iconos |
| [Oxlint](https://oxc.rs) | Revisión del código |

Los modelos 3D están en formato GLB y las imágenes, en WebP.

## Instalación

Se necesita [Node.js](https://nodejs.org) 20.19 o superior de la rama 20, o 22.12 en adelante.

```bash
git clone https://github.com/DiegoH81/Pagina_web_historia.git
cd Pagina_web_historia
npm install
npm run dev
```

La página se abre en `http://localhost:5173`.

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Revisa los tipos y genera la versión final en `dist/` |
| `npm run preview` | Muestra la versión compilada |
| `npm run lint` | Revisa el código con Oxlint |



**Integrantes:**

- Diego Sebastián Astorga Cárdenas
- Diego Alejandro Hidalgo Machaca
- Astrid Judith Huarcaya Lizarraga
- Jose Miguel Mateo Valdivia Castillo
- Maria de los Angeles Vasquez Pineda
