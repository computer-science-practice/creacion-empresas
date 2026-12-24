# Creación de Empresas

Asignatura de Creación de Empresas de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática: emprender e innovar con incertidumbre, encontrar un
problema y validarlo con clientes, idear y probar la solución, el modelo de negocio, el marketing y la
tracción, y los números de una empresa nueva (demanda, costes, punto de equilibrio, tesorería y
financiación). El contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/creacion-empresas/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, métodos, herramientas… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los temas se publican uno a
uno.

## Temario

Quince temas en cuatro bloques:

**Emprender**

1. Emprender e innovar
2. El equipo fundador
3. Trabajar con incertidumbre

**Del problema a la solución**

4. Encontrar un problema
5. Entrevistar a clientes
6. Clientes y competencia
7. Idear la solución
8. Producto mínimo viable y prototipos

**El modelo de negocio**

9. El modelo de negocio
10. Ingresos y precio
11. Marketing, ventas y tracción

**Los números**

12. Estimar la demanda
13. Costes y punto de equilibrio
14. Tesorería y plan económico-financiero
15. Financiar la empresa

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
