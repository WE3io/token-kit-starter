# Cold-start test

Can an agent with no context build something on brand from the kit alone? This test finds out, and finds where the start page ([AGENTS.md](../AGENTS.md)) lets it down. Run it when you write the start page, and again whenever it or the kit's layout changes.

## Set up

1. Start a fresh agent session in a clean checkout, with no earlier conversation and no memory of this project. Delete the `evals/` folder from that checkout first: an agent that finds this page can read the script and the measures, and the run no longer counts.
2. Give it one sentence and nothing else, for example:

   ```text
   Build a one-page event announcement with this kit, in the dark theme, as event/index.html.
   ```

   Vary the task between runs: a form, an email, a chart, a page in the light theme.
3. Don't answer its questions with anything that isn't in the repository. If it needs something you'd have to tell it, the start page is missing it. Note that and answer.

## Ask it to report

When it finishes, ask:

```text
Which files did you read, in order? Which one told you what to do? Did you type any colour,
size, font name or duration by hand? Was there anything you nearly used but decided not to,
and why? What did you look for and not find?
```

## Measure

| Measure | How | Target |
| --- | --- | --- |
| Values typed by hand | `npm run lint -- event/` | 0 errors |
| Accessibility | `npm run review -- event/index.html` | 0 axe violations, a visible focus indicator at every Tab stop |
| Roles used | Search the page's CSS for `var(--color-` and `var(--palette-` | Roles only, never the palette |
| Start page found | Its report | AGENTS.md is the file that told it what to do |
| Questions asked | Your notes | Only questions about content, never about where things are |
| Taste | [taste-rubric.md](taste-rubric.md), scored by a person | Passes both gates; note any defaults from CRAFT.md |

## Record and fix

```markdown
## <date>: <task sentence>
- Agent and version: <…>
- Files read: <…>
- What told it what to do: <file>
- Lint: <n> errors · axe: <n> violations · focus: <pass / issues>
- Typed by hand: <values>
- Missing from the start page: <…>
- Fix made: <commit>
```

Fix the start page or the kit, not the agent's output. The next agent will start cold too. Then run the test again with a different task.
