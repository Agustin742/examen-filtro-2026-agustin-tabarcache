# IA_HISTORY.md — Registro de Uso de IA

**Alumno/a:** Agustin Tabarcache
**Fecha:** 23/04/2026

---

> **Instrucciones:** Documentar los 2 prompts más importantes que usaste durante el examen.
> Completar **todas** las secciones con criterio propio. No se trata de copiar lo que generó la IA — se evalúa tu capacidad de analizar, detectar errores y tomar decisiones técnicas fundamentadas.
>
> **Mínimo por sección de análisis: 3 oraciones.** Respuestas de una línea no se consideran válidas.

---

> **Ejemplo de análisis insuficiente** ❌
> _"La IA generó el código y funcionó bien."_
>
> **Ejemplo de análisis aceptable** ✅
> _"La IA reemplazó los `<div>` por etiquetas semánticas, pero usó `<section>` para la navegación en lugar de `<nav>`. Lo detecté al revisar la estructura en DevTools. Técnicamente es incorrecto porque `<nav>` tiene un rol ARIA implícito que `<section>` no tiene, así que lo corregí manualmente."_

---

## Prompt 1

### Momento del proceso

```
Empece a usar este prompt cuando me di cuenta de la inconsitencia de las respuestas, creo que debo mejorar con la exitud de lo que hago pero me sirvio mucho para reformular y estar mas conforme con los resultados.
```

### Lo que le pedí a la IA

```
Actua como un Prompt enginner, tu objetivo sera reformular los prompts que te escriba para que tengas mas cooerencia y cohecion ademas de ayudar a evitar las ambiguedades del resultado final.
Restricciones: 
No te tomes libertades creativas trata de manetener lo que dice el prompt orignal.
Usa las siguiente estructura: Rol, Objetivo, Tecnologia, Requisitos Obligatoris, Reestricciones y Output.
verifica que las respuestas sean en md y que las respuestas no deben incluir explicaciones

### Análisis del resultado obtenido

```
Depues de usar los prompts generados por este, note que el resultado me resultaba mas exacto
Me requierio mucho mas lectura que antes pero menos iteraciones sobre el resultado
El resultado no era exacto lo que pedia, pero con minimas correciones quedaba como queria 
```

### Qué debí corregir manualmente y por qué

```
Me toco corregir detalles de entrega o ambiguedades que dejaba la IA como, hacer tales cosas.
```

---

## Prompt 2

### Momento del proceso

```
Use este prompt para corregir para arreglar el html
```

### Lo que le pedí a la IA

```
Actúa como un desarrollador senior especializado en HTML5 semántico, accesibilidad (a11y) y CSS.

## Objetivo
Refactorizar el HTML proporcionado para mejorar su semántica, accesibilidad y cumplimiento de estándares, sin romper el diseño visual.

## Tecnología
- HTML5 (principal)
- CSS (solo si es necesario ajustar estilos)

## Requisitos obligatorios

1. **Semántica HTML**
   - Reemplazar todos los `<div>` y `<span>` utilizados con fines estructurales por etiquetas semánticas apropiadas .
   - Evitar el uso de `<div>` salvo que sea estrictamente necesario (por ejemplo, cuando no exista alternativa semántica válida).

2. **Imágenes**
   - Agregar atributo `alt` descriptivo a todas las imágenes (`<img>`).
   - Si la imagen es decorativa, usar `alt=""`.

3. **Formularios**
   - Asociar cada campo con su `<label>` correspondiente.
   - Usar correctamente `for` (en `<label>`) e `id` (en inputs).
   - Mantener accesibilidad para lectores de pantalla.

4. **Botones**
   - Reemplazar cualquier “botón falso” (`<div class="btn">`, `<span>`, etc.) por `<button>` o `<input type="button">`.

5. **Accesibilidad (WCAG 2.1 AA)**
   - Ajustar la paleta de colores para cumplir contraste mínimo de **4.5:1** en texto normal.
   - Mantener la estética y colores originales lo más posible.

6. **Estructura base del documento**
   - Asegurar `lang="es"` en `<html>`.
   - Incluir `<meta name="viewport" content="width=device-width, initial-scale=1.0">` en `<head>`.

7. **Consistencia entre HTML y CSS**
   - Mantener coherencia entre clases e IDs.
   - Si se modifica una clase en el HTML, actualizar también su definición en CSS.

8. **Idioma**
   - El contenido visible debe estar en español.
   - Nombres de clases, IDs y atributos deben estar en inglés.

9. **Estilos**
   - Mantener la estructura visual del sitio.
   - No cambiar la intención del diseño.
   - Evitar estilos inline; usar `<style>` o CSS externo.

## Restricciones
- No modificar el contenido textual salvo para mejorar accesibilidad si es necesario.
- No agregar funcionalidades nuevas.
- No eliminar secciones existentes.

## Output
- Devolver únicamente el código final corregido.
- No incluir explicaciones.
```

### Análisis del resultado obtenido

```
Genero un Html casi perfecto, quitando dos cosas que me falto agregar a mi considero que el resultado es el esperado
```

### Qué debí corregir manualmente y por qué

```
Me toco corregir el form group, ya que lo dejo con el borde y tambien retocar las posicion de lo dd
```

---

## Reflexión final

```
Desde que decidi hacer el cambio de promptear, no hubo errores graves, tuve que cambiar algunas reglas css o uno que otro span o div suelto. Pero creo que es una herramienta que me soluciono mucho. La verdad los nervios me ganaron al princio. resolvio a la primera el js y de manera bastante rapida. Creo que traria de formular mejor mis peticiones y objetivos, en especial por los nervios
```
