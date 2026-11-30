# Taste rubric

Use this to review expressive work against [CRAFT.md](../CRAFT.md): a new direction, a landing page, a campaign or a fresh surface. It gives reviewers, including agents, a shared vocabulary. It doesn't make the decision. A person chooses, and records why.

## Before scoring

Have these open beside the work, at the size it will be seen:

- the brief and the surface's audience;
- the mood board with its notes, the tensions, the anti-references and the taste log;
- the contact sheet from `npm run review`, in every supported theme and width.

## Two gates first

These aren't scored. Work that fails either one goes back before anyone discusses taste.

1. **Correct.** `npm run check` and `npm run lint` pass, and the review record shows no automated accessibility violations.
2. **Built from the kit.** The work uses the kit's roles, text styles and components, with no typed values. Lint shows this.

## Score each criterion from 1 to 4

Point at the element behind every score. A score without evidence doesn't count.

| Criterion | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| **Point of view.** Does it express the brand's tensions, leaning the way the brief asks? | Could be anyone's | Leans the right way in places | Clearly leans the right way | Holds every tension, and nothing goes too far |
| **One bold move.** Is there one memorable decision? | None | Several, competing | One, but timid | One, confident, and the rest supports it |
| **Hierarchy.** Does the squint test show the intended first, second and third reads? | No order | Order is there but steps are timid | Clear order | Unmistakable, with big steps between levels |
| **Restraint.** Has everything earned its place? Is there one accent? | Crowded, accents everywhere | Some clutter | Little to remove | Nothing to remove |
| **Rhythm and space.** Is spacing on the scale, with tight groups and generous gaps between them? | Even or random | Mostly on the scale, little grouping | Clear groups | Rhythm that guides the eye, with one deliberate break |
| **Typographic craft.** Pairing, measure, leading, rag, curly quotes, kerning at display sizes. | Defaults throughout | Basics right, details missed | Details mostly right | Considered down to the punctuation |
| **Detail and finish.** Optical alignment, signature details, edges, every state. | Rough | Some signature details | Consistent and finished | Details you notice the second time |
| **Distinctiveness.** Does it pass the swap test? Is it free of the defaults list? Is it closer to the references than the anti-references? | Fails the swap test | Two or more defaults by accident | One default, deliberate | Unmistakably this brand |
| **Fit.** Does it serve the audience and the task in the brief? | Serves neither | Serves one | Serves both | Makes the task easier and the brand clearer |

Don't add the scores up. A direction with a 4 for point of view and a 2 for finish may be the right one to develop. Use the scores to say *why*, and to decide what to fix next.

## Prompt for a reviewing agent

For a fairer read, run this in a fresh session, not the one that made the directions. An agent grading its own work scores it too kindly, and it reads the conversation instead of the written direction ([field guide](../FIELD-GUIDE.md#one-loop-for-making-new-things)).

```text
You are the checker. You didn't make <directions>, and you haven't seen the conversation that
made them. Review them with evals/taste-rubric.md, using only what is written in this
repository: the brief, the sketchbook's answers, the tensions, the anti-references and the
taste log. First confirm both gates from the lint and review output. If a direction fails a
gate or repeats an anti-reference, send it back to the maker with the reason. After two
rounds, stop and report it as dropped, with one line saying why. Then score each remaining
direction from 1 to 4 on each criterion. For every score, name the element and the reference,
tension or anti-reference behind it. List the defaults from CRAFT.md that you can see. End
with the single change that would most improve each direction. Don't recommend a winner.
A person decides.
```

## Record the outcome

Add an entry to the taste log:

```markdown
## <date>: <surface>
- Directions reviewed: A (<axis end>), B, C
- Dropped by the checker: <direction, and the one-line reason, or none>
- Chosen: B, because <reason in the brief's terms>
- Rejected: A, because <reason>. It joins the anti-references.
- Outcome: <taken as is / edited / rejected>. <What the person changed, and the rule it was written into.>
- Next fix: <the one change>
- Reviewed by: <person>, with scores from <checker agent or person>
```

The outcome line shows whether anyone is still looking. If a loop's results have been taken as is for a month, look hard at the next one before accepting it.
