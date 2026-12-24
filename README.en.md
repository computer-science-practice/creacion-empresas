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
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version. Topics are published one at a
time.

## Syllabus

Fifteen topics in four blocks:

**Starting up**

1. Entrepreneurship and innovation
2. The founding team
3. Working under uncertainty

**From problem to solution**

4. Finding a problem
5. Interviewing customers
6. Customers and competitors
7. Coming up with the solution
8. Minimum viable product and prototypes

**The business model**

9. The business model
10. Revenue and pricing
11. Marketing, sales and traction

**The numbers**

12. Estimating demand
13. Costs and the break-even point
14. Cash flow and the financial plan
15. Funding the company

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Every change that reaches `main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
