# Portafolio Personal — Claudia Perea

¡Hola! Soy **Claudia Perea**, Coder de Riwi y desarrolladora de software en formación. 

Este repositorio contiene el desarrollo de mi portafolio personal, un espacio digital creado para presentar mi perfil profesional, dar a conocer mis habilidades en programación y compartir algunos de los proyectos que he desarrollado durante mi proceso de aprendizaje.

El proyecto busca combinar diseño, creatividad y funcionalidad mediante el uso de tecnologías frontend.

**Repositorio:** [Portafolio - GitHub](https://github.com/claudianperea/portafolio.git)

---

## Sobre el proyecto

El portafolio es una página web personal que permite conocer mi perfil, mis intereses en el mundo de la tecnología y mis conocimientos actuales en desarrollo de software.

La página cuenta con diferentes secciones que organizan la información de manera visual e interactiva:

- **Inicio:** presentación personal y mensaje de bienvenida.
- **Sobre mí:** información sobre mi perfil, intereses y valores.
- **Proyectos:** presentación de trabajos desarrollados, incluyendo Rueda Libre.
- **Skills:** descripción de mis conocimientos en desarrollo web y fundamentos de programación.
- **Contacto:** información para establecer comunicación.

---

## Tecnologías utilizadas

Para el desarrollo del proyecto se utilizaron las siguientes tecnologías:

| Tecnología | Uso en el proyecto |
|---|---|
| HTML5 | Estructuración y organización del contenido de la página. |
| CSS3 | Diseño visual, estilos, distribución de elementos y responsive design. |
| JavaScript | Interactividad y modelado de la información del perfil profesional. |
| Tailwind CSS | Configuración de estilos y manejo de los temas claro y oscuro. |
| Git | Control de versiones del proyecto. |
| GitHub | Almacenamiento y gestión del repositorio. |

### Herramientas y conceptos aplicados

- Etiquetas semánticas de HTML.
- Flexbox y CSS Grid.
- Variables personalizadas de CSS.
- Media Queries para diseño responsivo.
- Manipulación del DOM.
- Eventos de JavaScript.
- Variables y tipos de datos.
- Template literals.
- Uso de `console.log()` y `console.table()`.
- Configuración de Tailwind CSS.

---

## Funcionalidades

El portafolio incorpora diferentes elementos interactivos para mejorar la experiencia de navegación:

### 1. Navegación por secciones
Barra de navegación que permite desplazarse entre las diferentes secciones de la página.

### 2. Tarjeta interactiva sobre mí
Una tarjeta con efecto de espejo que gira al hacer clic, mostrando información personal, fotografía y algunos de mis valores.

### 3. Modo claro y oscuro
La página permite alternar entre dos temas visuales:

- Modo claro: utiliza una paleta de colores cálidos.
- Modo oscuro: utiliza una tonalidad violeta con texto claro.

La preferencia del tema se almacena mediante `localStorage`, permitiendo conservar la selección del usuario.

### 4. Diseño responsivo
La interfaz se adapta a diferentes tamaños de pantalla mediante CSS Grid, Flexbox y Media Queries.

Se contemplan:
- Computadores.
- Tabletas.
- Dispositivos móviles.
- Pantallas de gran tamaño.

### 5. Información dinámica en JavaScript
Se incorporó un archivo JavaScript para representar mi perfil profesional mediante variables y diferentes tipos de datos.

La información se muestra en la consola del navegador utilizando `console.table()` y `console.log()`.

---

## 📁 Estructura del proyecto

```text
portafolio/
│
├── css/
│   └── styles.css
│
├── img/
│   ├── foto-perfil.png
│   └── mariposa.jpg
│
├── js/
│   └── main.js
│
├── src/
│   ├── input.css
│   └── output.css
│
├── index.html
├── tailwind.config.js
├── package.json
├── package-lock.json
├── bitacora.md
└── README.md
```

### Descripción de los archivos principales

- `index.html`: contiene la estructura principal de la página y sus diferentes secciones.
- `css/styles.css`: contiene los estilos personalizados, las animaciones y las adaptaciones responsivas.
- `js/main.js`: contiene la declaración de variables que representan mi perfil profesional y su impresión en consola.
- `src/input.css`: contiene las directivas de Tailwind CSS y la configuración de las variables de color para los temas.
- `src/output.css`: contiene los estilos CSS generados por Tailwind.
- `tailwind.config.js`: configura Tailwind CSS y habilita el modo oscuro mediante clases.
- `package.json`: contiene la información del proyecto y los comandos para ejecutar Tailwind CSS.
- `bitacora.md`: documenta el desarrollo de las actividades y los avances del proyecto.

---

## ⚙️ Instalación y ejecución

Para ejecutar el proyecto localmente, sigue estos pasos:

### 1. Clonar el repositorio

Abre una terminal y ejecuta:

```bash
git clone https://github.com/claudianperea/portafolio.git
```

### 2. Ingresar a la carpeta

```bash
cd portafolio
```

### 3. Instalar las dependencias

Es necesario tener Node.js y npm instalados.

Ejecuta:

```bash
npm install
```

### 4. Ejecutar Tailwind CSS

Para trabajar en modo desarrollo y generar los estilos automáticamente:

```bash
npm run dev
```

Este comando mantiene Tailwind CSS en modo observación (`watch`), detectando cambios para actualizar los estilos.

Para generar una versión optimizada de los estilos:

```bash
npm run build
```

### 5. Abrir el proyecto

Abre el archivo `index.html` en el navegador. También puedes utilizar la extensión **Live Server** de Visual Studio Code para visualizar los cambios durante el desarrollo.

---

## Diseño y experiencia visual

El diseño del portafolio utiliza una identidad visual basada en formas geométricas, colores cálidos y contrastes entre tonalidades violetas, rosadas y crema.

Se utilizan diferentes recursos de CSS para crear una interfaz visualmente atractiva:

- Figuras geométricas decorativas.
- Efectos de transición.
- Sombras personalizadas.
- Tarjetas interactivas.
- Cambios de tema.
- Distribuciones adaptables a diferentes dispositivos.

El objetivo es presentar mi perfil de una manera creativa, sin dejar de lado la organización y facilidad de navegación.

---

## Proceso de aprendizaje

Este proyecto forma parte de mi proceso de formación como desarrolladora de software en **Riwi**.

Durante su construcción he trabajado en el fortalecimiento de conocimientos relacionados con:

- Estructuración de páginas web con HTML.
- Personalización de interfaces mediante CSS.
- Diseño responsivo.
- Uso de herramientas como Tailwind CSS.
- Introducción e integración de JavaScript.
- Declaración y clasificación de variables.
- Identificación de tipos de datos.
- Representación de información mediante la consola del navegador.
- Uso de Git y GitHub para gestionar el código fuente.

El portafolio también representa un proyecto en constante evolución, al que se incorporarán nuevas funcionalidades y proyectos a medida que avance en mi formación.

---

## Autora

**Claudia Perea**

- Coder de Riwi.
- Clan: Tesla.
- Jornada: AM.
- Ubicación: Medellín, Colombia.
- Perfil: Desarrolladora de software en formación.

**Correo:** andrea07082006@gmail.com
**GitHub:** [@claudianperea](https://github.com/claudianperea).
