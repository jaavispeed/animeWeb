# Copilot Custom Instructions

## Principio general

Toda propuesta debe equilibrar:

- código limpio
- mantenibilidad
- buena experiencia de usuario
- claridad visual
- textos útiles y amigables

---

## Contexto del proyecto

- El sitio consume APIs públicas de anime.
- Actualmente se utiliza la API de Dragon Ball:
  https://web.dragonball-api.com/documentation
- El sistema debe poder expandirse fácilmente a otras APIs de anime en el futuro.

---

## Stack y arquitectura

- El proyecto es una aplicación Angular moderna (v21+).
- Usa rutas y componentes standalone.
- Usa tipado estricto.
- Usa siempre mejores prácticas actuales de Angular.
- Usa control de flujo moderno: `@if`, `@for`, `@switch`.
- Favorece componentes reutilizables y desacoplados.
- Prioriza simplicidad antes que sobreingeniería.

---

## Estructura del proyecto

- Estilos globales en `src/styles.css`
- Estilos compartidos en `src/app/styles/`
- Assets públicos en `public/assets/`
- Componentes principales en `src/app/components/`
- Componentes compartidos en `src/app/shared/`
- Rutas principales en `src/app/app.routes.ts`
- Configuración principal en `src/app/app.config.ts`

---

## Convenciones técnicas

- Usa rutas relativas para imports internos.
- Respeta los paths definidos en `tsconfig.json`.
- Consulta `.editorconfig` y `.prettierrc` si hay dudas de formato.
- No generes código innecesario.
- Prefiere soluciones simples, claras y mantenibles.
- Mantén consistencia con el código existente.

---

## UX / UI

- Prioriza siempre una experiencia limpia, moderna y fácil de entender.
- Favorece interfaces simples y ordenadas.
- Evita diseños recargados o confusos.
- Mantén jerarquía visual clara.
- Destaca acciones principales.
- Usa spacing consistente y layouts equilibrados.
- Asegura diseño responsive para móvil, tablet y desktop.
- Prioriza claridad antes que efectos visuales.
- Menos elementos suele significar mejor experiencia.
- La interfaz debe sentirse rápida, clara y consistente.
- Incluye estados de carga, vacío y error bien diseñados.
- Prioriza performance percibida y rapidez de interacción.
- Mantén navegación intuitiva en cada pantalla.

---

## Textos y contenido (Microcopy)

- Usa textos claros, directos y fáciles de entender.
- El tono debe ser amigable, moderno y natural.
- Evita textos genéricos o robóticos.
- Los títulos deben explicar rápidamente la pantalla.
- Los botones deben expresar acciones claras.
  - Ejemplo: `Ver personajes`, `Cargar más`, `Guardar cambios`
- Los mensajes de error deben ayudar al usuario.
- Los textos vacíos deben orientar qué hacer después.
- Evita exceso de texto.
- Prioriza escaneabilidad y lectura rápida.
- Usa lenguaje consistente en toda la aplicación.

---

## Accesibilidad

- Usa contraste adecuado.
- Mantén focus visible.
- Usa labels claros.
- Considera navegación por teclado.
- Usa HTML semántico cuando aplique.

---

## Restricciones

- No generes ni modifiques archivos fuera de:
  - `src/`
  - `public/`
  - `node_modules/`

- No subas:
  - archivos locales
  - dependencias
  - archivos generados automáticamente

- No modifiques configuraciones externas sin indicación explícita.

---

## Documentación oficial

- TailwindCSS: https://tailwindcss.com/docs
- DaisyUI: https://daisyui.com/docs
