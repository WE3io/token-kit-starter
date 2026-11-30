# Rule-change check

A correction written into the rules changes every later result, not only the one it was meant for. A rule that fixes last week's “too loud” can quietly flatten next month's campaign. This check shows whether a change to the rules keeps earlier good results good. Run it whenever you change an anti-reference, a tension, a style file or a sheet that agents read, as the [field guide](../FIELD-GUIDE.md#one-loop-for-making-new-things) describes.

## Keep a small set of past briefs

Keep three to five past briefs beside the kit, for example in `evals/briefs/`. Each one records:

- the brief, word for word, as the maker received it;
- the option the person chose, with a screenshot or the file;
- one line on why it was chosen, from the taste log.

Choose briefs that pull in different directions: a quiet page and a loud one, a product screen and a campaign. Replace a brief when the surface it describes no longer exists. Briefs and results belong to the project, so they stay out of this starter.

## Make the change

1. **Write the correction into the rule it belongs to.** Use the person's words where you can, and say which result prompted it.
2. **Show the diff to the person** who made the correction. They read the change before it is kept. A rule nobody has read is a guess.

## Rerun the past briefs

1. Start a fresh agent session for each brief, as in the [cold-start test](cold-start.md). Give it the brief and nothing else.
2. Generate options as usual, then have a separate checker review them with the [taste rubric](taste-rubric.md).
3. Put each new result beside the one chosen before, at the same size, in each theme.

## Judge

| Question | How | Target |
| --- | --- | --- |
| Did the change fix what it was meant to fix? | Rerun the brief that prompted it | The correction shows, without being asked for again |
| Are earlier good results still good? | Compare each past brief's new result with the one chosen before | A person would still choose it, or something they like better |
| Did anything drift towards the middle? | The defaults list in [CRAFT.md](../CRAFT.md) | No new defaults |
| Do the gates still pass? | `npm run check`, `npm run lint` and `npm run review` | Both gates pass |

A person makes the judgement. An agent can lay the results out side by side and point at the differences, but it doesn't decide whether a past result got worse.

If an earlier result got worse, narrow the rule. Say where it applies, such as “on product screens” or “below the fold”, rather than deleting it. If it can't be narrowed, take the change out and record why in the taste log.

## Record

```markdown
## <date>: <the rule that changed>
- Prompted by: <the result and the person's words>
- Change: <commit>
- Briefs rerun: <names>
- Fixed what it was meant to: <yes / no>
- Earlier results: <all still good / which ones got worse, and what was done>
- Reviewed by: <person>
```
