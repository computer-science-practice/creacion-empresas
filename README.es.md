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
| Ejercicios | Más de 450 preguntas tipo test de tres niveles, muchas sobre un caso corto o un cálculo, con pistas y la razón de cada opción, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Libros y guías abiertos, plantillas, datos y fuentes oficiales. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Quince temas en cuatro bloques:

**Emprender**

1. [Emprender e innovar](https://computer-science-practice.github.io/creacion-empresas/temario/tema-1/)
2. [El equipo fundador](https://computer-science-practice.github.io/creacion-empresas/temario/tema-2/)
3. [Trabajar con incertidumbre](https://computer-science-practice.github.io/creacion-empresas/temario/tema-3/)

**Del problema a la solución**

4. [Encontrar un problema](https://computer-science-practice.github.io/creacion-empresas/temario/tema-4/)
5. [Entrevistar a clientes](https://computer-science-practice.github.io/creacion-empresas/temario/tema-5/)
6. [Clientes y competencia](https://computer-science-practice.github.io/creacion-empresas/temario/tema-6/)
7. [Idear la solución](https://computer-science-practice.github.io/creacion-empresas/temario/tema-7/)
8. [Producto mínimo viable y prototipos](https://computer-science-practice.github.io/creacion-empresas/temario/tema-8/)

**El modelo de negocio**

9. [El modelo de negocio](https://computer-science-practice.github.io/creacion-empresas/temario/tema-9/)
10. [Ingresos y precio](https://computer-science-practice.github.io/creacion-empresas/temario/tema-10/)
11. [Marketing, ventas y tracción](https://computer-science-practice.github.io/creacion-empresas/temario/tema-11/)

**Los números**

12. [Estimar la demanda](https://computer-science-practice.github.io/creacion-empresas/temario/tema-12/)
13. [Costes y punto de equilibrio](https://computer-science-practice.github.io/creacion-empresas/temario/tema-13/)
14. [Tesorería y plan económico-financiero](https://computer-science-practice.github.io/creacion-empresas/temario/tema-14/)
15. [Financiar la empresa](https://computer-science-practice.github.io/creacion-empresas/temario/tema-15/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← preguntas de cada tema (una por archivo YAML, en los dos idiomas)
src/content/temas/       ← cuántas preguntas de cada nivel salen en la práctica y en el examen
src/content/diagramas/   ← figuras de los temas (lienzos, embudos y círculos de mercado)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las figuras y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
