# Entrepreneurship

The Entrepreneurship subject of **Computer Science Practice**, a project with study material for the
Computer Engineering degree: starting up and innovating under uncertainty, finding a problem and
validating it with customers, coming up with and testing the solution, the business model, marketing and
traction, and the numbers of a new company (demand, costs, break-even point, cash flow and funding). The
content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/creacion-empresas/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, methods, tools… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Over 450 multiple-choice questions at three levels, many about a short case or a calculation, with hints and the reason behind each option, and an exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Open books and guides, templates, data and official sources. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Fifteen topics in four blocks:

**Starting up**

1. [Entrepreneurship and innovation](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-1/)
2. [The founding team](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-2/)
3. [Working under uncertainty](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-3/)

**From problem to solution**

4. [Finding a problem](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-4/)
5. [Interviewing customers](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-5/)
6. [Customers and competitors](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-6/)
7. [Coming up with the solution](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-7/)
8. [Minimum viable product and prototypes](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-8/)

**The business model**

9. [The business model](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-9/)
10. [Revenue and pricing](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-10/)
11. [Marketing, sales and traction](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-11/)

**The numbers**

12. [Estimating demand](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-12/)
13. [Costs and the break-even point](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-13/)
14. [Cash flow and the financial plan](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-14/)
15. [Funding the company](https://computer-science-practice.github.io/creacion-empresas/en/temario/tema-15/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← questions for each topic (one YAML file each, in both languages)
src/content/temas/       ← how many questions of each level appear in practice and in the exam
src/content/diagramas/   ← the topics' figures (canvases, funnels and market circles)
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, figures and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, is merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
