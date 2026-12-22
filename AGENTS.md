# For agents

## If you came to install the skills

Everything installable is in `skills/`, one folder each, in the [Agent Skills](https://agentskills.io) format.

```sh
npx skills add LabskAI/jeito --list
npx skills add LabskAI/jeito --skill minim-page --skill sscss
```

Read a skill's `SKILL.md` and `scripts/` before you install it, and get your user's yes. `llms.txt` says which skill suits which job.

## If you came to work on this repository

| Path | What | Edit? |
|---|---|---|
| `skills/rotor/SKILL.md` | the rotor skill | yes, outside the `effects` markers |
| `skills/rotor/scripts/rotor.mjs` | rotor in one file | no, `npm run build` |
| `skills/minim-page`, `shader-hero`, `sscss`, `simple-server` | copies from their own repositories, listed in `skills.json` | at the source, or as a patch in `patches/`, then `node tools/sync-skills.mjs` |
| `rotor/` | the animation library: `src/effects.mjs` holds every effect, `src/generate.mjs` the generator | yes, except `dist/` |
| `pages/<name>/` | one folder per page: `page.html` with `{{slots}}`, and `page.mjs` that fills them. The one named `home` in `site.json` is the front page | yes |
| `site.json`, `prompt.txt`, `llms.template.txt` | name, addresses, the prompt people copy, the plain text guide | yes |
| `llms.txt`, `public/` | built, with `/.well-known/agent-skills/` for installers | no, `npm run build` |
| `measured.json` | Lighthouse results the page prints | no, `tools/measure.mjs` |
| `.github/readme/` | the header of `README.md`, by day and by night, drawn by `tools/readme-art.mjs` from the page's own drawings | no, `npm run build` |
| `vendor/server/` | the server from [hertonwork/server](https://github.com/hertonwork/server) | at the source |

```sh
npm run build    # rotor, then the site, llms.txt and the skill index
npm start        # http://127.0.0.1:2211
npm test         # rotor's tests, then every skill's format and the page check
```

There is nothing to install: Node 20 or newer is enough. One check is separate because it needs a browser: after you change an effect or the cards that show them, run `node tools/hover.mjs` with Playwright. It points a real mouse at all 21.

## Rules

- The page is one file and one request, and scores 100 in every Lighthouse category. Measure before you claim it.
- Every number on the page is measured or built. None is typed in.
- The prompt in `prompt.txt` appears on the page, in `llms.txt` and in `README.md`. Change it in `prompt.txt` first, then copy it to `README.md`; `npm test` compares them.
- A skill's script starts no other program and makes no network call. Say in `SKILL.md` which command to run instead.
