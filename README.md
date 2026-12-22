# jeito

Open source skills that teach a coding agent to build web pages people enjoy and can use: one HTML file, no framework, no web fonts, motion included.

*Jeito* (ZHAY-too) is Portuguese for a knack: the clever, practical way to get something done.

The site is [jeito.dev](https://jeito.dev/). It is a new project, and rotor, its animation library, is not on npm yet.

## Give this to your agent

Paste it into the coding agent you already use. It reads the skills first and waits for your word before it installs anything.

```text
Set up the jeito skills from https://github.com/LabskAI/jeito in this project. They teach you to build fast web pages in one HTML file.

1. List them: npx skills add LabskAI/jeito --list
2. Read each one's SKILL.md and scripts in the repo's skills folder, and run any checks you normally run on a new skill. Tell me what each one does and what its scripts can touch.
3. When I say go, install them: npx skills add LabskAI/jeito --skill '*'
4. Then ask me what page I need. Build it with minim-page and style it with sscss. Add rotor where motion helps, shader-hero if I want a moving background, and simple-server to serve it.
```

## Or install them yourself

```sh
npx skills add LabskAI/jeito --list                 # what is here
npx skills add LabskAI/jeito --skill minim-page     # one of them
npx skills add LabskAI/jeito --skill '*'            # all of them
```

`npx skills` is [Vercel's installer](https://github.com/vercel-labs/skills). It sends anonymous usage data unless you set `DO_NOT_TRACK=1`. You can also copy a folder from `skills/` into your agent's skills folder by hand.

| Skill | What it does | License |
|---|---|---|
| [`minim-page`](skills/minim-page/SKILL.md) | builds the page: one HTML file that reacts to people | MPL-2.0 |
| [`sscss`](skills/sscss/SKILL.md) | styles it with tiny class names and keeps only the rules the page uses | MPL-2.0 |
| [`shader-hero`](skills/shader-hero/SKILL.md) | puts a moving background behind the first screen | MPL-2.0 |
| [`rotor`](skills/rotor/SKILL.md) | adds motion, one effect at a time | MIT |
| [`simple-server`](skills/simple-server/SKILL.md) | serves it from a small Node server | MIT |

## What the skills can touch

Each skill is a `SKILL.md`, some reference text, and small Node scripts with no dependencies. The scripts read the page you name and, with `--write`, change it. They make no network calls. Two things to know:

- `minim-page/scripts/check.mjs --serve` puts your page on `localhost` until you stop it, so you can run Lighthouse on it.
- `shader-hero/scripts/inline.mjs` uses `esbuild` to shrink its output if your project already has it.

The instructions also name commands that do reach the network when you or your agent run them, such as `npx lighthouse` and `npx @labs_kai/server`.

## rotor

[rotor](https://github.com/hertonwork/rotor) is the animation library behind the skill, in its own repository: 21 effects, one class each, and a page carries only the ones it uses. All of them together are 8.5 KB, or 2.6 KB compressed.

## Work on it

[AGENTS.md](AGENTS.md) has the layout and the commands. The site in `public/` is one file, and every score on it comes from `tools/measure.mjs`.

By [Herton Fontineli](https://github.com/hertonwork). The site and rotor are MIT. The skills from [minim](https://github.com/hertonwork/minim) and [sscss](https://github.com/hertonwork/sscss) stay under [MPL-2.0](LICENSES/MPL-2.0.txt).
