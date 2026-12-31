<p align="center">
  <a href="https://jeito.dev/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/readme/night.svg">
      <img src=".github/readme/day.svg" width="100%" alt="Beautiful pages, built to be used. Five things hang on a rail: a chair named minim, a broom named sscss, a clock named rotor, a sun named solos and a lighthouse keeper named radar.">
    </picture>
  </a>
</p>

# jeito

**Five palindromes on a rail.** Four small open source projects teach your coding agent to build web pages people enjoy and can use: one HTML file, no framework, no web fonts, motion included. The fifth checks a skill before your agent reads it.

```sh
npx skills add LabskAI/jeito
```

*Jeito* (ZHAY-too) is Portuguese for a knack: the clever, practical way to get something done. See it at work on **[jeito.dev](https://jeito.dev/)**: one file, one request, 100 in every Lighthouse category.

## On the rail

| Project | What it does |
|---|---|
| **[minim](https://minim.herton.work/)**<br><sub>from 1.2 KB</sub> | **The chair.** It seats the whole page: one HTML file that reacts to people, with no framework to load. |
| **[sscss](https://sscss.herton.work/)**<br><sub>300 B core</sub> | **The broom.** It styles the page with tiny class names, then sweeps out every rule the page never used. |
| **[rotor](https://github.com/hertonwork/rotor)**<br><sub>21 effects, 2.6 KB</sub> | **The clock.** It adds motion that helps people follow along, one effect at a time. |
| **[solos](https://solos.herton.work/)**<br><sub>0 dependencies</sub> | **The sun.** It keeps the light on: one Node file sends the page to the browser, with nothing to install. |
| **[radar](https://radar.herton.work/)**<br><sub>works on its page</sub> | **The keeper.** It reads a skill before your agent does, and shows you the lines that matter. Give it a public GitHub link. |

Every name reads the same backwards. Go on, check.

Sizes are compressed. On npm they are `@labs_kai/minim`, `@labs_kai/sscss` and `@labs_kai/solos`; rotor is not there yet.

## Give this to your agent

Paste it into the coding agent you already use. It reads the skills first and waits for your word before it installs anything.

```text
Set up the jeito skills from https://github.com/LabskAI/jeito in this project. They teach you to build fast web pages in one HTML file.

1. List them: npx skills add LabskAI/jeito --list
2. Read each one's SKILL.md and scripts in the repo's skills folder, and run any checks you normally run on a new skill. Tell me what each one does and what its scripts can touch.
3. When I say go, install them: npx skills add LabskAI/jeito --skill '*'
4. Then ask me what page I need. Build it with minim and style it with sscss. Add rotor where motion helps, and use solos to serve it.
```

## Or install it yourself

```sh
npx skills add LabskAI/jeito --list         # look first
npx skills add LabskAI/jeito --skill '*'    # take everything
npx skills add hertonwork/sscss             # take one: minim, sscss, rotor or solos
```

`npx skills` is [Vercel's installer](https://github.com/vercel-labs/skills). It sends anonymous usage data unless you set `DO_NOT_TRACK=1`. You can also copy a folder from [`skills/`](skills) into your agent's skills folder by hand.

## What it can touch

Each skill is a `SKILL.md`, some reference text, and small Node scripts with no dependencies. The scripts read the page you name and, with `--write`, change it. They make no network calls. Two things to know about minim:

- Its page check can put your page on `localhost` with `--serve`, until you stop it, so you can run Lighthouse on it.
- Its moving backgrounds are shrunk with `esbuild` if your project already has it.

The instructions also name commands that do reach the network when you or your agent run them, such as `npx lighthouse` and `npx @labs_kai/solos`.

## Work on it

[AGENTS.md](AGENTS.md) has the layout and the commands. The site in `public/` is one file, and every score on it comes from `tools/measure.mjs`.

By [Herton Fontineli](https://herton.work/). Everything in this repository is open source under the [MIT license](LICENSE).
