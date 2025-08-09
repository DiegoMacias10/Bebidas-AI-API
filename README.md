# Buscador de Bebidas con Inteligencia Artificial

Aplicación web desarrollada con **React** y **TypeScript** que permite buscar bebidas a partir de ingredientes y tipo de bebida seleccionados en un formulario validado, ademas de poder agregar a favoritos.  
Integra dos APIs:  
1. **API de bebidas** para obtener recetas e información.  
2. **API de Inteligencia Artificial** para generar descripciones creativas o recomendaciones adicionales sobre la bebida seleccionada.

---

## Tecnologías utilizadas

-  **React** + **TypeScript** — desarrollo tipado, mantenible y modular
-  **TailwindCSS** — diseño moderno, limpio y responsivo
-  **Zustand** — gestión de estado global simple y eficiente
-  **Zod** — validación estricta del formulario y de las respuestas de las APIs
-  **API de Bebidas** — para consultar recetas e información de cocteles
-  **API de Inteligencia Artificial** — para generar texto adicional con IA

---

## Funcionalidades

-  Formulario validado con **Zod** para ingresar:
  - Ingredientes (ej: vodka, limón, menta)
  - Tipo de bebida (ej: cóctel, sin alcohol, batido)
-  Consulta a la **API de bebidas** para obtener resultados filtrados
-  Posibilidad de agregar bebidas a favoritos
-  Visualización de:
  - Nombre de la bebida
  - Imagen
  - Ingredientes y cantidades
  - Instrucciones de preparación
-  Generación de una descripción creativa o recomendación mediante la **API de IA**
-  Estado global centralizado con **Zustand**

---

##  Lógica de la aplicación

- **Formulario**: validado con Zod para asegurar que el usuario introduzca datos válidos.
- **Gestión de estado**: toda la lógica de búsqueda, resultados y recomendaciones de IA se maneja con Zustand, evitando prop-drilling.
- **Flujo**:
  1. Usuario ingresa ingredientes y tipo de bebida.
  2. Se consulta la API de bebidas para obtener recetas coincidentes.
  3. Al seleccionar una bebida, se consulta la API de IA para generar una descripción o recomendación especial.

- Enlace de proyecto subido a Netlify:
https://bebidas-api-ai-diego-macias.netlify.app/